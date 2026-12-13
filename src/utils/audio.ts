// Gentle, autism-friendly Web Audio chimes & On-Demand Cached Arabic Text-to-Speech
// - Generates TTS audio ONLY when a speaker button is clicked
// - Debounces rapid repeated clicks and deduplicates in-flight TTS requests
// - Caches generated audio locally in memory + IndexedDB for future offline/zero-API replay

import { getCachedTtsAudio, setCachedTtsAudio } from './offlineStorage';
import { ArabicAudioEntry, resolveArabicAudioEntry } from '../data/arabicAudioMap';

let audioCtx: AudioContext | null = null;
let currentTtsSource: AudioBufferSourceNode | null = null;
let activeHtmlAudio: HTMLAudioElement | null = null;
let activeUtterance: SpeechSynthesisUtterance | null = null;
let pendingSpeakTimeout: number | null = null;
let activeSpeechRequestId = 0;
let lastSpeakClickTime = 0;
let lastSpeakText = '';

export const ARABIC_VOICE_UNAVAILABLE_MESSAGE =
  'ملف الصوت العربي غير متوفر حالياً، يرجى إضافة ملفات MP3 العربية أو تفعيل الصوت العربي على الجهاز.';

export interface ArabicAudioStatus {
  available: boolean;
  message: string | null;
}

let arabicAudioStatus: ArabicAudioStatus = { available: true, message: null };
const arabicAudioListeners = new Set<(status: ArabicAudioStatus) => void>();

function setArabicAudioStatus(next: ArabicAudioStatus): void {
  arabicAudioStatus = next;
  arabicAudioListeners.forEach((listener) => listener(next));
}

export function subscribeArabicAudioStatus(
  listener: (status: ArabicAudioStatus) => void
): () => void {
  arabicAudioListeners.add(listener);
  listener(arabicAudioStatus);
  return () => {
    arabicAudioListeners.delete(listener);
  };
}

export function dismissArabicAudioMessage(): void {
  if (arabicAudioStatus.message !== null) {
    setArabicAudioStatus({ ...arabicAudioStatus, message: null });
  }
}

const TTS_DEBOUNCE_MS = 280;

// Client-side memory cache of decoded AudioBuffers for instant replay
const decodedAudioCache = new Map<string, AudioBuffer>();
const MAX_CLIENT_AUDIO_CACHE = 100;

// Deduplicate concurrent TTS fetches for the same phrase (used only by AI Assistant screen)
const inFlightTtsFetches = new Map<string, Promise<string | null>>();

// Cached browser SpeechSynthesis voices populated synchronously and via onvoiceschanged
let cachedVoices: SpeechSynthesisVoice[] = [];
let voicesListenerInitialized = false;

function initSpeechVoicesListener(): void {
  if (voicesListenerInitialized || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }
  voicesListenerInitialized = true;
  const synth = window.speechSynthesis;
  const syncVoices = () => {
    try {
      const list = synth.getVoices();
      if (list && list.length > 0) {
        cachedVoices = list;
      }
    } catch {
      // Ignore browser voice query errors
    }
  };
  syncVoices();
  try {
    synth.addEventListener('voiceschanged', syncVoices);
  } catch {
    synth.onvoiceschanged = syncVoices;
  }
}

if (typeof window !== 'undefined') {
  initSpeechVoicesListener();
}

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
  activeSpeechRequestId += 1;
  if (pendingSpeakTimeout !== null && typeof window !== 'undefined') {
    window.clearTimeout(pendingSpeakTimeout);
    pendingSpeakTimeout = null;
  }
  if (currentTtsSource) {
    try {
      currentTtsSource.stop();
      currentTtsSource.disconnect();
    } catch {
      // Ignore already-stopped source
    }
    currentTtsSource = null;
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
  activeUtterance = null;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // Ignore speechSynthesis cancel errors
    }
  }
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
    // Soft C-major triad chime (C5 -> E5 -> G5)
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
    // Warm, calm, non-punitive soft tone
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

function playDecodedBuffer(
  ctx: AudioContext,
  buffer: AudioBuffer,
  requestId: number,
  rate = 1
): void {
  if (requestId !== activeSpeechRequestId) return;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }

  const source = ctx.createBufferSource();
  const gain = ctx.createGain();
  gain.gain.value = 0.92;
  source.playbackRate.value = Math.max(0.7, Math.min(1.2, rate));
  source.buffer = buffer;
  source.connect(gain);
  gain.connect(ctx.destination);
  source.onended = () => {
    if (currentTtsSource === source) {
      currentTtsSource = null;
    }
  };
  currentTtsSource = source;
  source.start(0);
}

function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binary = window.atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

function speakWithBrowserFallback(text: string, rate = 0.88): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }
  try {
    const synth = window.speechSynthesis;
    synth.cancel();

    const speakNow = () => {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ar-SA';
      utterance.rate = Math.max(0.7, Math.min(1.1, rate));
      utterance.pitch = 1.04;
      utterance.volume = 0.92;

      const voices = synth.getVoices();
      const arabicVoice =
        voices.find((v) => v.lang.toLowerCase() === 'ar-sa') ||
        voices.find((v) => v.lang.toLowerCase().startsWith('ar'));
      if (arabicVoice) {
        utterance.voice = arabicVoice;
      }
      synth.speak(utterance);
    };

    const voices = synth.getVoices();
    if (voices.length > 0) {
      speakNow();
    } else {
      let spoken = false;
      const handleVoices = () => {
        if (spoken) return;
        spoken = true;
        synth.removeEventListener('voiceschanged', handleVoices);
        speakNow();
      };
      synth.addEventListener('voiceschanged', handleVoices);
      window.setTimeout(() => {
        if (!spoken) {
          spoken = true;
          synth.removeEventListener('voiceschanged', handleVoices);
          speakNow();
        }
      }, 150);
    }
  } catch {
    // Ignore speech synthesis errors on unsupported devices
  }
}

async function decodeAndPlayBase64(
  base64Audio: string,
  cacheKey: string,
  ctx: AudioContext | null,
  requestId: number,
  rate = 1
): Promise<void> {
  if (requestId !== activeSpeechRequestId) return;

  if (ctx) {
    const arrayBuf = base64ToArrayBuffer(base64Audio);
    const audioBuffer = await ctx.decodeAudioData(arrayBuf);
    if (requestId !== activeSpeechRequestId) return;

    if (decodedAudioCache.size >= MAX_CLIENT_AUDIO_CACHE) {
      const oldestKey = decodedAudioCache.keys().next().value;
      if (oldestKey) decodedAudioCache.delete(oldestKey);
    }
    decodedAudioCache.set(cacheKey, audioBuffer);
    playDecodedBuffer(ctx, audioBuffer, requestId, rate);
  } else {
    const audio = new Audio(`data:audio/wav;base64,${base64Audio}`);
    audio.playbackRate = Math.max(0.7, Math.min(1.2, rate));
    await audio.play();
  }
}

async function fetchTtsWithDedup(trimmed: string): Promise<string | null> {
  const existing = inFlightTtsFetches.get(trimmed);
  if (existing) {
    return existing;
  }

  const fetchPromise = (async (): Promise<string | null> => {
    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: trimmed }),
        signal: AbortSignal.timeout(10000),
      });

      if (!response.ok) {
        return null;
      }

      const data = (await response.json()) as { audioBase64?: string };
      if (!data.audioBase64) return null;

      void setCachedTtsAudio(trimmed, data.audioBase64);
      return data.audioBase64;
    } catch {
      return null;
    } finally {
      inFlightTtsFetches.delete(trimmed);
    }
  })();

  inFlightTtsFetches.set(trimmed, fetchPromise);
  return fetchPromise;
}

export function speakArabic(
  text: string,
  enabled: boolean,
  options?: { rate?: number }
): void {
  if (!enabled || typeof window === 'undefined') {
    return;
  }
  const trimmed = text.trim();
  if (!trimmed) return;
  const rate = options?.rate ?? 1;

  // Debounce rapid repeated clicks on the same speaker button
  const now = Date.now();
  if (trimmed === lastSpeakText && now - lastSpeakClickTime < TTS_DEBOUNCE_MS) {
    return;
  }
  lastSpeakClickTime = now;
  lastSpeakText = trimmed;

  // Synchronously unlock AudioContext inside user gesture before any async work
  const ctx = getAudioContext();
  stopSpeaking();
  const requestId = activeSpeechRequestId;

  const cachedBuffer = decodedAudioCache.get(trimmed);
  if (cachedBuffer && ctx) {
    playDecodedBuffer(ctx, cachedBuffer, requestId, rate);
    return;
  }

  void (async () => {
    try {
      // 1. Check persistent IndexedDB cache (0 API calls)
      const persistedBase64 = await getCachedTtsAudio(trimmed);
      if (requestId !== activeSpeechRequestId) return;
      if (persistedBase64) {
        await decodeAndPlayBase64(persistedBase64, trimmed, ctx, requestId, rate);
        return;
      }

      // 2. If offline, skip network request immediately and use device Arabic TTS
      if (!navigator.onLine) {
        speakWithBrowserFallback(trimmed, rate === 1 ? 0.88 : rate);
        return;
      }

      // 3. Online: fetch deduplicated TTS once and cache locally in IndexedDB
      const base64Audio = await fetchTtsWithDedup(trimmed);
      if (requestId !== activeSpeechRequestId) return;
      if (!base64Audio) {
        speakWithBrowserFallback(trimmed, rate === 1 ? 0.88 : rate);
        return;
      }

      await decodeAndPlayBase64(base64Audio, trimmed, ctx, requestId, rate);
    } catch {
      if (requestId === activeSpeechRequestId) {
        speakWithBrowserFallback(trimmed, rate === 1 ? 0.88 : rate);
      }
    }
  })();
}

const ARABIC_SINGLE_LETTER_SPOKEN_MAP: Record<string, string> = {
  أ: 'أَلِف',
  ا: 'أَلِف',
  ب: 'بَاء',
  ت: 'تَاء',
  ث: 'ثَاء',
  ج: 'جِيم',
  ح: 'حَاء',
  خ: 'خَاء',
  د: 'دَال',
  ذ: 'ذَال',
  ر: 'رَاء',
  ز: 'زَاي',
  س: 'سِين',
  ش: 'شِين',
  ص: 'صَاد',
  ض: 'ضَاد',
  ط: 'طَاء',
  ظ: 'ظَاء',
  ع: 'عَيْن',
  غ: 'غَيْن',
  ف: 'فَاء',
  ق: 'قَاف',
  ك: 'كَاف',
  ل: 'لَام',
  م: 'مِيم',
  ن: 'نُون',
  ه: 'هَاء',
  'هـ': 'هَاء',
  و: 'وَاو',
  ي: 'يَاء',
};

function stripArabicDiacritics(input: string): string {
  return input.replace(/[\u064B-\u065F\u0670]/g, '').trim();
}

function normalizeVoiceLang(lang: string): string {
  return (lang || '').trim().toLowerCase().replace(/_/g, '-');
}

export function findBestArabicVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  if (!voices || voices.length === 0) return null;

  const isExplicitlyEnglishOrOtherNonArabic = (v: SpeechSynthesisVoice): boolean => {
    const l = normalizeVoiceLang(v.lang);
    return l.length > 0 && !l.startsWith('ar');
  };

  return (
    voices.find((v) => normalizeVoiceLang(v.lang) === 'ar-eg') ||
    voices.find((v) => normalizeVoiceLang(v.lang) === 'ar-sa') ||
    voices.find((v) => normalizeVoiceLang(v.lang).startsWith('ar-eg')) ||
    voices.find((v) => normalizeVoiceLang(v.lang).startsWith('ar-sa')) ||
    voices.find((v) => normalizeVoiceLang(v.lang) === 'ar' || normalizeVoiceLang(v.lang).startsWith('ar-')) ||
    voices.find(
      (v) =>
        !isExplicitlyEnglishOrOtherNonArabic(v) &&
        (v.name.toLowerCase().includes('arabic') || v.name.includes('عرب'))
    ) ||
    null
  );
}

function getCurrentVoices(): SpeechSynthesisVoice[] {
  initSpeechVoicesListener();
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return [];
  }
  const fresh = window.speechSynthesis.getVoices();
  if (fresh && fresh.length > 0) {
    cachedVoices = fresh;
    return fresh;
  }
  return cachedVoices;
}

function waitForSpeechVoices(timeoutMs = 350): Promise<SpeechSynthesisVoice[]> {
  const existing = getCurrentVoices();
  if (existing.length > 0) {
    return Promise.resolve(existing);
  }
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return Promise.resolve([]);
  }

  return new Promise((resolve) => {
    const synth = window.speechSynthesis;
    let settled = false;

    const finish = () => {
      if (settled) return;
      settled = true;
      try {
        synth.removeEventListener('voiceschanged', onVoicesChanged);
      } catch {
        // Ignore cleanup error
      }
      resolve(getCurrentVoices());
    };

    const onVoicesChanged = () => {
      const loaded = getCurrentVoices();
      if (loaded.length > 0) {
        finish();
      }
    };

    try {
      synth.addEventListener('voiceschanged', onVoicesChanged);
    } catch {
      synth.onvoiceschanged = onVoicesChanged;
    }

    window.setTimeout(finish, timeoutMs);
  });
}

async function tryPlayStaticLocalAudioUrl(
  url: string,
  rate: number,
  requestId: number
): Promise<boolean> {
  if (requestId !== activeSpeechRequestId || typeof window === 'undefined') {
    return false;
  }

  return new Promise((resolve) => {
    let settled = false;
    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      resolve(ok);
    };

    try {
      const audio = new Audio(url);
      audio.preload = 'auto';
      audio.playbackRate = Math.max(0.7, Math.min(1.1, rate));

      const cleanup = () => {
        audio.oncanplaythrough = null;
        audio.onerror = null;
        audio.onended = null;
      };

      audio.oncanplaythrough = () => {
        if (requestId !== activeSpeechRequestId) {
          cleanup();
          finish(false);
          return;
        }
        activeHtmlAudio = audio;
        audio.onended = () => {
          if (activeHtmlAudio === audio) {
            activeHtmlAudio = null;
          }
        };
        audio
          .play()
          .then(() => finish(true))
          .catch(() => {
            if (activeHtmlAudio === audio) activeHtmlAudio = null;
            finish(false);
          });
      };

      audio.onerror = () => {
        cleanup();
        finish(false);
      };

      window.setTimeout(() => finish(false), 900);
    } catch {
      finish(false);
    }
  });
}

// Track MP3 URLs confirmed missing in current session so repeated taps skip extra 404 fetches
const missingMp3Paths = new Set<string>();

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
 * Allows saving a real Arabic MP3/audio Blob directly into offline IndexedDB storage for a letter or word.
 */
export async function saveLocalArabicAudioBlob(textOrPath: string, blob: Blob): Promise<boolean> {
  if (typeof window === 'undefined') return false;
  try {
    const buffer = await blob.arrayBuffer();
    const base64 = arrayBufferToBase64(buffer);
    const entry = resolveArabicAudioEntry(textOrPath);
    const storageKey = entry ? `mp3:${entry.mp3Path}` : textOrPath;
    await setCachedTtsAudio(storageKey, base64);
    missingMp3Paths.delete(entry ? entry.mp3Path : textOrPath);
    return true;
  } catch {
    return false;
  }
}

async function fetchAndPlayMp3File(
  mp3Url: string,
  cacheKey: string,
  rate: number,
  requestId: number,
  ctx: AudioContext | null
): Promise<boolean> {
  if (
    requestId !== activeSpeechRequestId ||
    typeof window === 'undefined' ||
    missingMp3Paths.has(mp3Url)
  ) {
    return false;
  }

  try {
    const response = await fetch(mp3Url, { cache: 'default' });
    if (requestId !== activeSpeechRequestId) return false;

    const contentType = (response.headers.get('content-type') || '').toLowerCase();
    // Guard against Vite/SPA HTML fallback returning 200 text/html for missing MP3 paths
    if (!response.ok || contentType.includes('text/html')) {
      missingMp3Paths.add(mp3Url);
      return false;
    }

    const arrayBuffer = await response.arrayBuffer();
    if (requestId !== activeSpeechRequestId || arrayBuffer.byteLength < 128) {
      if (arrayBuffer.byteLength < 128) {
        missingMp3Paths.add(mp3Url);
      }
      return false;
    }

    if (ctx) {
      const audioBuffer = await ctx.decodeAudioData(arrayBuffer.slice(0));
      if (requestId !== activeSpeechRequestId) return false;

      // Persist base64 copy in IndexedDB after verified audio decode for guaranteed offline playback
      const base64 = arrayBufferToBase64(arrayBuffer);
      void setCachedTtsAudio(cacheKey, base64);

      if (decodedAudioCache.size >= MAX_CLIENT_AUDIO_CACHE) {
        const oldestKey = decodedAudioCache.keys().next().value;
        if (oldestKey) decodedAudioCache.delete(oldestKey);
      }
      decodedAudioCache.set(cacheKey, audioBuffer);
      playDecodedBuffer(ctx, audioBuffer, requestId, rate);
      return true;
    }

    const playedHtml = await tryPlayStaticLocalAudioUrl(mp3Url, rate, requestId);
    if (playedHtml) {
      const base64 = arrayBufferToBase64(arrayBuffer);
      void setCachedTtsAudio(cacheKey, base64);
    }
    return playedHtml;
  } catch {
    return false;
  }
}

async function tryPlayPrimaryLocalArabicMp3(
  rawText: string,
  spokenText: string,
  entry: ArabicAudioEntry | null,
  rate: number,
  requestId: number,
  ctx: AudioContext | null
): Promise<boolean> {
  if (requestId !== activeSpeechRequestId) return false;

  const strippedRaw = stripArabicDiacritics(rawText);
  const strippedSpoken = stripArabicDiacritics(spokenText);

  const cacheKeys = Array.from(
    new Set([
      ...(entry ? [`mp3:${entry.mp3Path}`] : []),
      rawText,
      strippedRaw,
      spokenText,
      strippedSpoken,
      `ar:${rawText}`,
      `ar:${strippedRaw}`,
    ])
  );

  // 1. Check in-memory decoded cache and offline IndexedDB storage first
  for (const key of cacheKeys) {
    const cachedBuf = decodedAudioCache.get(key);
    if (cachedBuf && ctx) {
      playDecodedBuffer(ctx, cachedBuf, requestId, rate);
      return true;
    }

    const idbBase64 = await getCachedTtsAudio(key);
    if (requestId !== activeSpeechRequestId) return false;
    if (idbBase64) {
      try {
        await decodeAndPlayBase64(idbBase64, key, ctx, requestId, rate);
        return true;
      } catch {
        // Continue to mapped MP3 file check
      }
    }
  }

  // 2. Fetch and play the mapped local Arabic MP3 file (primary pronunciation source)
  if (entry?.mp3Path) {
    const playedMapped = await fetchAndPlayMp3File(
      entry.mp3Path,
      `mp3:${entry.mp3Path}`,
      rate,
      requestId,
      ctx
    );
    if (playedMapped) return true;
    if (requestId !== activeSpeechRequestId) return false;
  }

  // 3. Secondary optional local path by Arabic text if unmapped
  const fallbackMp3Url = `/audio/arabic/words/${encodeURIComponent(strippedRaw)}.mp3`;
  if (entry?.mp3Path !== fallbackMp3Url) {
    const playedByText = await fetchAndPlayMp3File(
      fallbackMp3Url,
      `mp3:${fallbackMp3Url}`,
      rate,
      requestId,
      ctx
    );
    if (playedByText) return true;
  }

  return false;
}

function dispatchUtteranceSafely(
  synth: SpeechSynthesis,
  utterance: SpeechSynthesisUtterance,
  wasBusy: boolean,
  requestId: number
): void {
  const executeSpeak = () => {
    if (requestId !== activeSpeechRequestId) return;
    activeUtterance = utterance;
    const clearRef = () => {
      if (activeUtterance === utterance) {
        activeUtterance = null;
      }
    };
    utterance.onend = clearRef;

    try {
      if (synth.paused) {
        synth.resume();
      }
      synth.speak(utterance);
    } catch {
      clearRef();
    }
  };

  if (wasBusy) {
    // Small delay prevents Chromium/Android Chrome from canceling the newly queued utterance
    pendingSpeakTimeout = window.setTimeout(() => {
      pendingSpeakTimeout = null;
      executeSpeak();
    }, 55);
  } else {
    executeSpeak();
  }
}

/**
 * Local Arabic pronunciation system for alphabet letters & words (zero Gemini API calls):
 * 1. Primary: Plays locally stored Arabic MP3 files via arabicAudioMap (with memory & IndexedDB offline caching).
 * 2. Fallback: Uses browser Arabic SpeechSynthesis (ar-EG primary, ar-SA fallback, rate 0.8, never English voices).
 * 3. Missing Audio: Shows a friendly Arabic notice without failing.
 */
export function speakLocalArabic(
  text: string,
  enabled: boolean,
  options?: { rate?: number }
): void {
  if (!enabled || typeof window === 'undefined') {
    return;
  }
  const rawTrimmed = text.trim();
  if (!rawTrimmed) return;

  const entry = resolveArabicAudioEntry(rawTrimmed);
  const spokenText =
    entry?.spokenText ?? ARABIC_SINGLE_LETTER_SPOKEN_MAP[rawTrimmed] ?? rawTrimmed;
  const rate = options?.rate ?? 0.8;

  // Debounce rapid repeated clicks
  const now = Date.now();
  const key = `ar:${spokenText}`;
  if (key === lastSpeakText && now - lastSpeakClickTime < TTS_DEBOUNCE_MS) {
    return;
  }
  lastSpeakClickTime = now;
  lastSpeakText = key;

  const ctx = getAudioContext();
  const synthSupported = 'speechSynthesis' in window;
  const wasBusy =
    synthSupported && (window.speechSynthesis.speaking || window.speechSynthesis.pending);

  stopSpeaking();
  const requestId = activeSpeechRequestId;

  // Fast synchronous memory hit if this mapped MP3 was already decoded
  if (entry?.mp3Path && ctx) {
    const memKey = `mp3:${entry.mp3Path}`;
    const memBuf = decodedAudioCache.get(memKey);
    if (memBuf) {
      setArabicAudioStatus({ available: true, message: null });
      playDecodedBuffer(ctx, memBuf, requestId, rate);
      return;
    }
  }

  const speakWithFallbackArabicTts = async (): Promise<void> => {
    if (requestId !== activeSpeechRequestId) return;

    if (!synthSupported) {
      setArabicAudioStatus({
        available: false,
        message: ARABIC_VOICE_UNAVAILABLE_MESSAGE,
      });
      return;
    }

    const voices = await waitForSpeechVoices(380);
    if (requestId !== activeSpeechRequestId) return;

    const arabicVoice = findBestArabicVoice(voices);
    if (!arabicVoice) {
      // Never fall back to English voices for Arabic text
      setArabicAudioStatus({
        available: false,
        message: ARABIC_VOICE_UNAVAILABLE_MESSAGE,
      });
      return;
    }

    const synth = window.speechSynthesis;
    const normalizedLang = normalizeVoiceLang(arabicVoice.lang);
    const chosenLang =
      normalizedLang === 'ar-eg'
        ? 'ar-EG'
        : normalizedLang === 'ar-sa'
        ? 'ar-SA'
        : arabicVoice.lang || 'ar-EG';

    const utterance = new SpeechSynthesisUtterance(spokenText);
    utterance.voice = arabicVoice;
    utterance.lang = chosenLang;
    utterance.rate = Math.max(0.65, Math.min(1.0, rate));
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    utterance.onerror = () => {
      if (activeUtterance === utterance) {
        activeUtterance = null;
      }
      if (requestId === activeSpeechRequestId) {
        setArabicAudioStatus({
          available: false,
          message: ARABIC_VOICE_UNAVAILABLE_MESSAGE,
        });
      }
    };

    setArabicAudioStatus({ available: true, message: null });
    dispatchUtteranceSafely(synth, utterance, wasBusy, requestId);
  };

  void (async () => {
    // 1. Primary: Local Arabic MP3 file (or cached offline audio)
    const playedMp3 = await tryPlayPrimaryLocalArabicMp3(
      rawTrimmed,
      spokenText,
      entry,
      rate,
      requestId,
      ctx
    );
    if (requestId !== activeSpeechRequestId) return;

    if (playedMp3) {
      setArabicAudioStatus({ available: true, message: null });
      return;
    }

    // 2. Fallback: Browser Arabic SpeechSynthesis when MP3 is not present
    await speakWithFallbackArabicTts();
  })();
}

/**
 * Local English speech synthesis for English alphabet letters & words (uses en-US voice, never Arabic phonetics).
 */
export function speakLocalEnglish(
  text: string,
  enabled: boolean,
  options?: { rate?: number }
): void {
  if (!enabled || typeof window === 'undefined') return;
  const trimmed = text.trim();
  if (!trimmed) return;
  const rate = options?.rate ?? 0.84;

  // Debounce rapid clicks
  const now = Date.now();
  const key = `en:${trimmed}`;
  if (key === lastSpeakText && now - lastSpeakClickTime < TTS_DEBOUNCE_MS) {
    return;
  }
  lastSpeakClickTime = now;
  lastSpeakText = key;

  const synthSupported = 'speechSynthesis' in window;
  const wasBusy =
    synthSupported && (window.speechSynthesis.speaking || window.speechSynthesis.pending);

  stopSpeaking();
  const requestId = activeSpeechRequestId;

  if (!synthSupported) {
    playGentleTap(enabled);
    return;
  }

  const speakNow = (voices: SpeechSynthesisVoice[]) => {
    if (requestId !== activeSpeechRequestId) return;
    const synth = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(trimmed);
    utterance.lang = 'en-US';
    utterance.rate = Math.max(0.68, Math.min(1.1, rate));
    utterance.pitch = 1.02;
    utterance.volume = 0.95;

    const matchedVoice =
      voices.find((v) => normalizeVoiceLang(v.lang) === 'en-us') ||
      voices.find((v) => normalizeVoiceLang(v.lang).startsWith('en-')) ||
      voices.find((v) => normalizeVoiceLang(v.lang).startsWith('en'));

    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    if (voices.length === 0) {
      playGentleTap(enabled);
    }

    dispatchUtteranceSafely(synth, utterance, wasBusy, requestId);
  };

  const immediateVoices = getCurrentVoices();
  if (immediateVoices.length > 0) {
    speakNow(immediateVoices);
  } else {
    void waitForSpeechVoices(200).then((voices) => speakNow(voices));
  }
}
