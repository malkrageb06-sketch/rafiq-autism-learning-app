export type SpeechLanguage = 'ar' | 'en';

export type ArabicVoiceMode =
  | 'loading'
  | 'ar-eg'
  | 'ar-fallback'
  | 'unavailable'
  | 'unsupported';

export interface SpeechStatusSnapshot {
  isSupported: boolean;
  isPlaying: boolean;
  activeText: string | null;
  activeLang: SpeechLanguage | null;
  arabicVoiceMode: ArabicVoiceMode;
  selectedArabicVoiceName: string | null;
  selectedArabicVoiceLang: string | null;
  selectedEnglishVoiceName: string | null;
  selectedEnglishVoiceLang: string | null;
  isEgyptianArabicAvailable: boolean;
  availableArabicVoiceCount: number;
  message: string | null;
  statusLabel: string;
}

export interface SpeakOptions {
  lang?: SpeechLanguage;
  enabled?: boolean;
  rate?: number;
  pitch?: number;
  volume?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (reason: ArabicVoiceMode | 'error') => void;
  showNoticeOnUnavailable?: boolean;
}

export const ARABIC_SPEECH_UNAVAILABLE_MESSAGE =
  'ميزة النطق الصوتي العربي غير متاحة حالياً على هذا الجهاز.';

export const SPEECH_UNSUPPORTED_MESSAGE =
  'النطق الصوتي غير مدعوم في هذا المتصفح حالياً.';

const DEFAULT_ARABIC_RATE = 0.8;
const DEFAULT_ENGLISH_RATE = 0.84;
const MIN_RATE = 0.65;
const MAX_RATE = 1.1;
const MIN_PITCH = 0.8;
const MAX_PITCH = 1.25;
const CANCEL_SETTLE_DELAY_MS = 55;

const ARABIC_SINGLE_LETTER_SPOKEN_MAP: Record<string, string> = {
  أ: 'أَلِف',
  ا: 'أَلِف',
  إ: 'أَلِف',
  آ: 'أَلِف',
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
  ة: 'تَاء مَرْبُوطَة',
  و: 'وَاو',
  ي: 'يَاء',
  ى: 'أَلِف مَقْصُورَة',
};

let isInitialized = false;
let hasLoadedVoicesOnce = false;
let cachedVoices: SpeechSynthesisVoice[] = [];
let lockedArabicVoiceURI: string | null = null;
let lockedEnglishVoiceURI: string | null = null;
let activeUtterance: SpeechSynthesisUtterance | null = null;
let pendingSpeakTimer: number | null = null;
let playbackToken = 0;
let activeText: string | null = null;
let activeLang: SpeechLanguage | null = null;
let isPlaying = false;
let userMessage: string | null = null;
let externalStopCallback: (() => void) | null = null;

const statusListeners = new Set<(snapshot: SpeechStatusSnapshot) => void>();

function getSynthesis(): SpeechSynthesis | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null;
  }
  return window.speechSynthesis;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function isArabicVoice(voice: SpeechSynthesisVoice): boolean {
  const lang = (voice.lang || '').toLowerCase();
  const name = (voice.name || '').toLowerCase();
  if (lang === 'ar' || lang.startsWith('ar-') || lang.startsWith('ar_')) {
    return true;
  }
  // Never misclassify an explicitly non-Arabic voice (e.g. en-US) as Arabic.
  if (lang && !lang.startsWith('ar')) {
    return false;
  }
  return name.includes('arabic') || name.includes('عرب');
}

function isEnglishVoice(voice: SpeechSynthesisVoice): boolean {
  const lang = (voice.lang || '').toLowerCase();
  return lang === 'en' || lang.startsWith('en-') || lang.startsWith('en_');
}

function isEgyptianArabicVoice(voice: SpeechSynthesisVoice): boolean {
  const lang = (voice.lang || '').toLowerCase().replace('_', '-');
  return lang === 'ar-eg' || lang.startsWith('ar-eg-');
}

function isSaudiArabicVoice(voice: SpeechSynthesisVoice): boolean {
  const lang = (voice.lang || '').toLowerCase().replace('_', '-');
  return lang === 'ar-sa' || lang.startsWith('ar-sa-');
}

function scoreArabicVoice(voice: SpeechSynthesisVoice): number {
  const lang = (voice.lang || '').toLowerCase().replace('_', '-');
  const name = (voice.name || '').toLowerCase();
  let score = 0;

  if (isEgyptianArabicVoice(voice)) {
    score += 1000;
  } else if (isSaudiArabicVoice(voice)) {
    score += 600;
  } else if (lang.startsWith('ar-')) {
    score += 300;
  } else if (lang === 'ar') {
    score += 200;
  }

  // Prefer natural/neural/local Arabic voices subtly within the same locale tier
  if (name.includes('natural') || name.includes('neural')) score += 40;
  if (name.includes('salma') || name.includes('shaker') || name.includes('hoda')) score += 30;
  if (name.includes('google')) score += 20;
  if (voice.localService) score += 10;

  return score;
}

function scoreEnglishVoice(voice: SpeechSynthesisVoice): number {
  const lang = (voice.lang || '').toLowerCase().replace('_', '-');
  const name = (voice.name || '').toLowerCase();
  let score = 0;

  if (lang === 'en-us') score += 500;
  else if (lang.startsWith('en-us-')) score += 450;
  else if (lang === 'en-gb') score += 350;
  else if (lang.startsWith('en-')) score += 200;
  else if (lang === 'en') score += 100;

  if (name.includes('natural') || name.includes('neural')) score += 40;
  if (name.includes('google') || name.includes('samantha') || name.includes('aria')) score += 20;
  if (voice.localService) score += 10;

  return score;
}

function getVoiceIdentity(voice: SpeechSynthesisVoice): string {
  return voice.voiceURI || `${voice.name}::${voice.lang}`;
}

function loadVoicesFromBrowser(): SpeechSynthesisVoice[] {
  const synth = getSynthesis();
  if (!synth) return [];
  try {
    const voices = synth.getVoices() || [];
    if (voices.length > 0) {
      cachedVoices = voices;
      hasLoadedVoicesOnce = true;
    }
    return cachedVoices;
  } catch {
    return cachedVoices;
  }
}

function selectConsistentArabicVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const arabicVoices = voices.filter(isArabicVoice);
  if (arabicVoices.length === 0) {
    lockedArabicVoiceURI = null;
    return null;
  }

  // Upgrade lock if a genuine ar-EG voice becomes available after async voice loading
  const bestEgyptian = arabicVoices
    .filter(isEgyptianArabicVoice)
    .sort((a, b) => scoreArabicVoice(b) - scoreArabicVoice(a))[0];

  if (lockedArabicVoiceURI) {
    const locked = arabicVoices.find((v) => getVoiceIdentity(v) === lockedArabicVoiceURI);
    if (locked && (isEgyptianArabicVoice(locked) || !bestEgyptian)) {
      return locked;
    }
  }

  const chosen =
    bestEgyptian ||
    arabicVoices.slice().sort((a, b) => scoreArabicVoice(b) - scoreArabicVoice(a))[0] ||
    null;

  lockedArabicVoiceURI = chosen ? getVoiceIdentity(chosen) : null;
  return chosen;
}

function selectConsistentEnglishVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const englishVoices = voices.filter(isEnglishVoice);
  if (englishVoices.length === 0) {
    lockedEnglishVoiceURI = null;
    return null;
  }

  if (lockedEnglishVoiceURI) {
    const locked = englishVoices.find((v) => getVoiceIdentity(v) === lockedEnglishVoiceURI);
    if (locked) return locked;
  }

  const chosen =
    englishVoices.slice().sort((a, b) => scoreEnglishVoice(b) - scoreEnglishVoice(a))[0] || null;
  lockedEnglishVoiceURI = chosen ? getVoiceIdentity(chosen) : null;
  return chosen;
}

function buildStatusLabel(
  mode: ArabicVoiceMode,
  voice: SpeechSynthesisVoice | null
): string {
  switch (mode) {
    case 'ar-eg':
      return voice
        ? `صوت عربي مصري (ar-EG) • ${voice.name}`
        : 'صوت عربي مصري (ar-EG)';
    case 'ar-fallback':
      return voice
        ? `صوت عربي بديل (${voice.lang}) • ${voice.name}`
        : 'صوت عربي بديل متاح على الجهاز';
    case 'unavailable':
      return 'لا يوجد صوت عربي متاح على هذا الجهاز';
    case 'unsupported':
      return 'النطق الصوتي غير مدعوم في هذا المتصفح';
    case 'loading':
    default:
      return 'جاري التحقق من الأصوات المتاحة على الجهاز...';
  }
}

export function getSpeechStatus(): SpeechStatusSnapshot {
  ensureInitialized();
  const synth = getSynthesis();
  if (!synth) {
    return {
      isSupported: false,
      isPlaying: false,
      activeText: null,
      activeLang: null,
      arabicVoiceMode: 'unsupported',
      selectedArabicVoiceName: null,
      selectedArabicVoiceLang: null,
      selectedEnglishVoiceName: null,
      selectedEnglishVoiceLang: null,
      isEgyptianArabicAvailable: false,
      availableArabicVoiceCount: 0,
      message: userMessage,
      statusLabel: buildStatusLabel('unsupported', null),
    };
  }

  const voices = loadVoicesFromBrowser();
  const arabicVoices = voices.filter(isArabicVoice);
  const selectedArabic = selectConsistentArabicVoice(voices);
  const selectedEnglish = selectConsistentEnglishVoice(voices);

  let mode: ArabicVoiceMode = 'loading';
  if (selectedArabic) {
    mode = isEgyptianArabicVoice(selectedArabic) ? 'ar-eg' : 'ar-fallback';
  } else if (hasLoadedVoicesOnce) {
    mode = 'unavailable';
  }

  return {
    isSupported: true,
    isPlaying,
    activeText,
    activeLang,
    arabicVoiceMode: mode,
    selectedArabicVoiceName: selectedArabic?.name ?? null,
    selectedArabicVoiceLang: selectedArabic?.lang ?? null,
    selectedEnglishVoiceName: selectedEnglish?.name ?? null,
    selectedEnglishVoiceLang: selectedEnglish?.lang ?? null,
    isEgyptianArabicAvailable: Boolean(selectedArabic && isEgyptianArabicVoice(selectedArabic)),
    availableArabicVoiceCount: arabicVoices.length,
    message: userMessage,
    statusLabel: buildStatusLabel(mode, selectedArabic),
  };
}

function emitStatus(): void {
  const snapshot = getSpeechStatus();
  statusListeners.forEach((listener) => {
    try {
      listener(snapshot);
    } catch {
      // Never break speech playback because of a subscriber error.
    }
  });
}

function handleVoicesChanged(): void {
  const synth = getSynthesis();
  if (!synth) return;
  try {
    cachedVoices = synth.getVoices() || [];
    hasLoadedVoicesOnce = true;
    // If an Arabic voice just appeared, clear any stale unavailable notice.
    const arabicVoice = selectConsistentArabicVoice(cachedVoices);
    if (arabicVoice && userMessage === ARABIC_SPEECH_UNAVAILABLE_MESSAGE) {
      userMessage = null;
    }
  } catch {
    // Ignore transient browser errors.
  }
  emitStatus();
}

function ensureInitialized(): void {
  if (isInitialized || typeof window === 'undefined') return;
  isInitialized = true;

  const synth = getSynthesis();
  if (!synth) return;

  loadVoicesFromBrowser();
  try {
    if (typeof synth.addEventListener === 'function') {
      synth.addEventListener('voiceschanged', handleVoicesChanged);
    } else {
      const prev = synth.onvoiceschanged;
      synth.onvoiceschanged = function (ev) {
        if (typeof prev === 'function') {
          prev.call(synth, ev);
        }
        handleVoicesChanged();
      };
    }
  } catch {
    // Ignore listener registration errors in restricted browsers.
  }
}

export function registerExternalStopCallback(cb: () => void): void {
  externalStopCallback = cb;
}

export function refreshAvailableVoices(): SpeechStatusSnapshot {
  ensureInitialized();
  const synth = getSynthesis();
  if (synth) {
    try {
      cachedVoices = synth.getVoices() || [];
      if (cachedVoices.length > 0) {
        hasLoadedVoicesOnce = true;
      }
    } catch {
      // Ignore errors.
    }
  }
  emitStatus();
  return getSpeechStatus();
}

export function subscribeSpeechStatus(
  listener: (snapshot: SpeechStatusSnapshot) => void
): () => void {
  ensureInitialized();
  statusListeners.add(listener);
  listener(getSpeechStatus());
  return () => {
    statusListeners.delete(listener);
  };
}

export function dismissSpeechNotice(): void {
  if (userMessage !== null) {
    userMessage = null;
    emitStatus();
  }
}

export function isSpeechPlaying(): boolean {
  return isPlaying;
}

export function detectSpeechLanguage(text: string): SpeechLanguage {
  const cleaned = text.trim();
  if (!cleaned) return 'ar';
  const hasArabic = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(cleaned);
  return hasArabic ? 'ar' : 'en';
}

export function normalizeTextForSpeech(text: string, lang: SpeechLanguage): string {
  const trimmed = text
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!trimmed) return '';

  if (lang === 'ar') {
    const mapped = ARABIC_SINGLE_LETTER_SPOKEN_MAP[trimmed];
    if (mapped) return mapped;
  }

  return trimmed;
}

function clearPendingTimer(): void {
  if (pendingSpeakTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(pendingSpeakTimer);
    pendingSpeakTimer = null;
  }
}

export function stopAllSpeech(): void {
  playbackToken += 1;
  clearPendingTimer();

  const wasActive = isPlaying || activeText !== null;
  activeUtterance = null;
  activeText = null;
  activeLang = null;
  isPlaying = false;

  if (externalStopCallback) {
    try {
      externalStopCallback();
    } catch {
      // Ignore stop callback errors.
    }
  }

  const synth = getSynthesis();
  if (synth) {
    try {
      if (synth.speaking || synth.pending) {
        synth.cancel();
      }
    } catch {
      // Ignore browser cancel errors.
    }
  }

  if (wasActive) {
    emitStatus();
  }
}

function waitForVoicesIfNeeded(maxWaitMs = 450): Promise<SpeechSynthesisVoice[]> {
  const synth = getSynthesis();
  if (!synth) return Promise.resolve([]);

  const immediate = loadVoicesFromBrowser();
  if (immediate.length > 0) {
    return Promise.resolve(immediate);
  }

  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      hasLoadedVoicesOnce = true;
      resolve(loadVoicesFromBrowser());
    };

    const timer = window.setTimeout(finish, maxWaitMs);
    const onChange = () => {
      window.clearTimeout(timer);
      try {
        synth.removeEventListener('voiceschanged', onChange);
      } catch {
        // Ignore cleanup errors.
      }
      finish();
    };

    try {
      synth.addEventListener('voiceschanged', onChange);
    } catch {
      window.clearTimeout(timer);
      finish();
    }
  });
}

export async function speak(text: string, options: SpeakOptions = {}): Promise<boolean> {
  ensureInitialized();

  const {
    enabled = true,
    pitch = 1.0,
    volume = 1.0,
    showNoticeOnUnavailable = true,
    onStart,
    onEnd,
    onError,
  } = options;

  if (!enabled) return false;

  const rawText = (text || '').trim();
  if (!rawText) return false;

  const lang: SpeechLanguage = options.lang ?? detectSpeechLanguage(rawText);
  const spokenText = normalizeTextForSpeech(rawText, lang);
  if (!spokenText) return false;

  const synth = getSynthesis();
  if (!synth) {
    if (lang === 'ar' && showNoticeOnUnavailable) {
      userMessage = SPEECH_UNSUPPORTED_MESSAGE;
      emitStatus();
    }
    onError?.('unsupported');
    return false;
  }

  const wasSpeakingOrPending = synth.speaking || synth.pending;
  stopAllSpeech();
  const currentToken = playbackToken;

  const voices = await waitForVoicesIfNeeded();
  if (currentToken !== playbackToken) {
    return false;
  }

  const utterance = new SpeechSynthesisUtterance(spokenText);

  if (lang === 'ar') {
    const arabicVoice = selectConsistentArabicVoice(voices);
    if (!arabicVoice) {
      if (showNoticeOnUnavailable) {
        userMessage = ARABIC_SPEECH_UNAVAILABLE_MESSAGE;
        emitStatus();
      }
      onError?.('unavailable');
      return false;
    }

    // Clear any stale unavailable warning once a valid Arabic voice is found.
    if (
      userMessage === ARABIC_SPEECH_UNAVAILABLE_MESSAGE ||
      userMessage === SPEECH_UNSUPPORTED_MESSAGE
    ) {
      userMessage = null;
    }

    utterance.voice = arabicVoice;
    utterance.lang = arabicVoice.lang || 'ar-EG';
    utterance.rate = clamp(options.rate ?? DEFAULT_ARABIC_RATE, MIN_RATE, MAX_RATE);
    utterance.pitch = clamp(pitch, MIN_PITCH, MAX_PITCH);
    utterance.volume = clamp(volume, 0, 1);
  } else {
    const englishVoice = selectConsistentEnglishVoice(voices);
    if (englishVoice) {
      utterance.voice = englishVoice;
      utterance.lang = englishVoice.lang || 'en-US';
    } else {
      utterance.lang = 'en-US';
    }
    utterance.rate = clamp(options.rate ?? DEFAULT_ENGLISH_RATE, MIN_RATE, MAX_RATE);
    utterance.pitch = clamp(pitch, MIN_PITCH, MAX_PITCH);
    utterance.volume = clamp(volume, 0, 1);
  }

  activeUtterance = utterance;
  activeText = rawText;
  activeLang = lang;

  const finishPlayback = () => {
    if (currentToken !== playbackToken) return;
    activeUtterance = null;
    activeText = null;
    activeLang = null;
    isPlaying = false;
    emitStatus();
  };

  utterance.onstart = () => {
    if (currentToken !== playbackToken) return;
    isPlaying = true;
    emitStatus();
    onStart?.();
  };

  utterance.onend = () => {
    if (currentToken !== playbackToken) return;
    finishPlayback();
    onEnd?.();
  };

  utterance.onerror = (event) => {
    if (currentToken !== playbackToken) return;
    const errCode = (event as SpeechSynthesisErrorEvent)?.error;
    finishPlayback();
    // 'canceled' and 'interrupted' are expected when stopping or switching audio.
    if (errCode === 'canceled' || errCode === 'interrupted') {
      return;
    }
    if (lang === 'ar' && showNoticeOnUnavailable) {
      userMessage = ARABIC_SPEECH_UNAVAILABLE_MESSAGE;
      emitStatus();
    }
    onError?.('error');
  };

  const triggerSpeak = () => {
    if (currentToken !== playbackToken) return;
    try {
      if (synth.paused) {
        synth.resume();
      }
      isPlaying = true;
      emitStatus();
      synth.speak(utterance);
    } catch {
      finishPlayback();
      if (lang === 'ar' && showNoticeOnUnavailable) {
        userMessage = ARABIC_SPEECH_UNAVAILABLE_MESSAGE;
        emitStatus();
      }
      onError?.('error');
    }
  };

  if (wasSpeakingOrPending) {
    pendingSpeakTimer = window.setTimeout(() => {
      pendingSpeakTimer = null;
      triggerSpeak();
    }, CANCEL_SETTLE_DELAY_MS);
  } else {
    triggerSpeak();
  }

  return true;
}

export function speakArabicText(
  text: string,
  options: Omit<SpeakOptions, 'lang'> = {}
): Promise<boolean> {
  return speak(text, { ...options, lang: 'ar' });
}

export function speakEnglishText(
  text: string,
  options: Omit<SpeakOptions, 'lang'> = {}
): Promise<boolean> {
  return speak(text, { ...options, lang: 'en' });
}
