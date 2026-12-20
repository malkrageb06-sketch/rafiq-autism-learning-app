// Gentle, autism-friendly Web Audio chimes & centralized free Web Speech API delegates.
// Zero paid API calls, zero mandatory MP3 fetches — all speech routes through speechService.

import {
  ARABIC_SPEECH_UNAVAILABLE_MESSAGE,
  dismissSpeechNotice,
  registerExternalStopCallback,
  speakArabicText,
  speakEnglishText,
  stopAllSpeech,
  subscribeSpeechStatus,
  type SpeechStatusSnapshot,
} from '../services/speechService';
import { setCachedTtsAudio } from './offlineStorage';
import { resolveArabicAudioEntry } from '../data/arabicAudioMap';

let audioCtx: AudioContext | null = null;
let currentBufferSource: AudioBufferSourceNode | null = null;
let activeHtmlAudio: HTMLAudioElement | null = null;
let lastSpeakClickTime = 0;
let lastSpeakText = '';

const TTS_DEBOUNCE_MS = 220;

export const ARABIC_VOICE_UNAVAILABLE_MESSAGE = ARABIC_SPEECH_UNAVAILABLE_MESSAGE;

export interface ArabicAudioStatus {
  available: boolean;
  message: string | null;
}

function toLegacyArabicStatus(snapshot: SpeechStatusSnapshot): ArabicAudioStatus {
  const unavailable =
    snapshot.arabicVoiceMode === 'unavailable' ||
    snapshot.arabicVoiceMode === 'unsupported';
  return {
    available: !unavailable,
    message: snapshot.message,
  };
}

export function subscribeArabicAudioStatus(
  listener: (status: ArabicAudioStatus) => void
): () => void {
  return subscribeSpeechStatus((snapshot) => {
    listener(toLegacyArabicStatus(snapshot));
  });
}

export function dismissArabicAudioMessage(): void {
  dismissSpeechNotice();
}

function stopLocalWebAudioSources(): void {
  if (currentBufferSource) {
    try {
      currentBufferSource.stop();
      currentBufferSource.disconnect();
    } catch {
      // Ignore already-stopped source
    }
    currentBufferSource = null;
  }
  if (activeHtmlAudio) {
    try {
      activeHtmlAudio.pause();
      activeHtmlAudio.currentTime = 0;
    } catch {
      // Ignore HTMLAudioElement stop errors
    }
    activeHtmlAudio = null;
  }
}

registerExternalStopCallback(stopLocalWebAudioSources);

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function stopSpeaking(): void {
  stopAllSpeech();
}

export function playGentleTap(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(523.25, ctx.currentTime + 0.08);

    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  } catch {
    // Ignore audio context errors on restricted browsers
  }
}

export function playSuccessChime(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, idx) => {
      const start = ctx.currentTime + idx * 0.11;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.08, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.36);
    });
  } catch {
    // Ignore audio errors
  }
}

export function playTryAgainNote(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(349.23, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(329.63, ctx.currentTime + 0.18);

    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.26);
  } catch {
    // Ignore audio errors
  }
}

function shouldDebounce(key: string): boolean {
  const now = Date.now();
  if (key === lastSpeakText && now - lastSpeakClickTime < TTS_DEBOUNCE_MS) {
    return true;
  }
  lastSpeakClickTime = now;
  lastSpeakText = key;
  return false;
}

/**
 * Unified free Arabic speech playback via browser Web Speech API (ar-EG priority).
 * Preserves the existing signature across the entire Rafiq app with zero paid API calls.
 */
export function speakArabic(
  text: string,
  enabled: boolean,
  options?: { rate?: number }
): void {
  if (!enabled || typeof window === 'undefined') return;
  const trimmed = text.trim();
  if (!trimmed) return;
  if (shouldDebounce(`ar:${trimmed}`)) return;

  const rate =
    options?.rate !== undefined
      ? options.rate >= 0.98
        ? 0.8
        : options.rate
      : 0.8;

  void speakArabicText(trimmed, { enabled: true, rate });
}

/**
 * Arabic letter and word pronunciation routed directly to the centralized Web Speech API engine.
 * Prioritizes ar-EG, falls back to another Arabic voice, and never uses English voices for Arabic.
 */
export function speakLocalArabic(
  text: string,
  enabled: boolean,
  options?: { rate?: number }
): void {
  if (!enabled || typeof window === 'undefined') return;
  const trimmed = text.trim();
  if (!trimmed) return;
  if (shouldDebounce(`ar-local:${trimmed}`)) return;

  const rate = options?.rate ?? 0.8;
  void speakArabicText(trimmed, { enabled: true, rate });
}

/**
 * English pronunciation routed directly to the centralized Web Speech API engine (en-US priority).
 */
export function speakLocalEnglish(
  text: string,
  enabled: boolean,
  options?: { rate?: number }
): void {
  if (!enabled || typeof window === 'undefined') return;
  const trimmed = text.trim();
  if (!trimmed) return;
  if (shouldDebounce(`en-local:${trimmed}`)) return;

  const rate = options?.rate ?? 0.84;
  void speakEnglishText(trimmed, { enabled: true, rate });
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...slice);
  }
  return window.btoa(binary);
}

/**
 * Preserved backwards-compatible helper for saving custom Arabic audio blobs offline if ever needed.
 */
export async function saveLocalArabicAudioBlob(textOrPath: string, blob: Blob): Promise<boolean> {
  if (typeof window === 'undefined') return false;
  try {
    const buffer = await blob.arrayBuffer();
    const base64 = arrayBufferToBase64(buffer);
    const entry = resolveArabicAudioEntry(textOrPath);
    const storageKey = entry ? `mp3:${entry.mp3Path}` : textOrPath;
    await setCachedTtsAudio(storageKey, base64);
    return true;
  } catch {
    return false;
  }
}
