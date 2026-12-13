export type AlphabetQuestionType =
  | 'select'
  | 'listen'
  | 'match-picture'
  | 'missing-letter'
  | 'trace';

export interface AlphabetQuizOption {
  id: string;
  label: string;
  sublabel?: string;
  emoji?: string;
}

export interface AlphabetQuizQuestion {
  id: string;
  language: 'ar' | 'en';
  type: AlphabetQuestionType;
  promptArabic: string;
  audioText?: string;
  visualEmoji?: string;
  visualWord?: string;
  missingWordPrompt?: string;
  traceGlyph?: string;
  traceSecondaryGlyph?: string;
  correctId: string;
  options: AlphabetQuizOption[];
  starsReward: number;
}

export interface ArabicLetterItem {
  id: string;
  letter: string;
  traceGlyph: string;
  letterName: string;
  spokenLetter: string;
  exampleWord: string;
  missingWordPrompt: string;
  emoji: string;
  accentColor: string;
  softBg: string;
  borderColor: string;
  rafiqIntro: string;
}

export interface EnglishLetterItem {
  id: string;
  upper: string;
  lower: string;
  spokenLetter: string;
  exampleWord: string;
  exampleWordArabicMeaning: string;
  missingWordPrompt: string;
  emoji: string;
  accentColor: string;
  softBg: string;
  borderColor: string;
  rafiqIntro: string;
}

export interface AlphabetLevelMeta {
  level: number;
  title: string;
  subtitle: string;
  typeLabel: string;
  accentColor: string;
  softBg: string;
  borderColor: string;
}

const CALM_PALETTE = [
  { accentColor: '#4A90E2', softBg: '#EFF6FF', borderColor: '#BFDBFE' },
  { accentColor: '#4CAF50', softBg: '#F0FDF4', borderColor: '#BBF7D0' },
  { accentColor: '#F59E0B', softBg: '#FFFBEB', borderColor: '#FDE68A' },
  { accentColor: '#7C69EF', softBg: '#F5F3FF', borderColor: '#DDD6FE' },
  { accentColor: '#0EA5E9', softBg: '#F0F9FF', borderColor: '#BAE6FD' },
  { accentColor: '#E5534B', softBg: '#FEF2F2', borderColor: '#FECACA' },
];

const RAW_ARABIC_LETTERS: Array<{
  id: string;
  letter: string;
  traceGlyph?: string;
  letterName: string;
  spokenLetter: string;
  exampleWord: string;
  missingWordPrompt: string;
  emoji: string;
}> = [
  { id: 'alif', letter: 'أ', letterName: 'ألف', spokenLetter: 'أَلِف', exampleWord: 'أسد', missingWordPrompt: '...سَد', emoji: '🦁' },
  { id: 'baa', letter: 'ب', letterName: 'باء', spokenLetter: 'بَاء', exampleWord: 'بطة', missingWordPrompt: '...طّة', emoji: '🦆' },
  { id: 'taa', letter: 'ت', letterName: 'تاء', spokenLetter: 'تَاء', exampleWord: 'تفاحة', missingWordPrompt: '...فّاحة', emoji: '🍎' },
  { id: 'thaa', letter: 'ث', letterName: 'ثاء', spokenLetter: 'ثَاء', exampleWord: 'ثعلب', missingWordPrompt: '...عْلب', emoji: '🦊' },
  { id: 'jeem', letter: 'ج', letterName: 'جيم', spokenLetter: 'جِيم', exampleWord: 'جمل', missingWordPrompt: '...مَل', emoji: '🐪' },
  { id: 'haa', letter: 'ح', letterName: 'حاء', spokenLetter: 'حَاء', exampleWord: 'حصان', missingWordPrompt: '...صَان', emoji: '🐴' },
  { id: 'khaa', letter: 'خ', letterName: 'خاء', spokenLetter: 'خَاء', exampleWord: 'خيار', missingWordPrompt: '...يَار', emoji: '🥒' },
  { id: 'dal', letter: 'د', letterName: 'دال', spokenLetter: 'دَال', exampleWord: 'ديك', missingWordPrompt: '...يك', emoji: '🐓' },
  { id: 'thal', letter: 'ذ', letterName: 'ذال', spokenLetter: 'ذَال', exampleWord: 'ذرة', missingWordPrompt: '...رَة', emoji: '🌽' },
  { id: 'raa', letter: 'ر', letterName: 'راء', spokenLetter: 'رَاء', exampleWord: 'ريشة', missingWordPrompt: '...يشة', emoji: '🪶' },
  { id: 'zay', letter: 'ز', letterName: 'زاي', spokenLetter: 'زَاي', exampleWord: 'زرافة', missingWordPrompt: '...رافة', emoji: '🦒' },
  { id: 'seen', letter: 'س', letterName: 'سين', spokenLetter: 'سِين', exampleWord: 'سمكة', missingWordPrompt: '...مَكة', emoji: '🐟' },
  { id: 'sheen', letter: 'ش', letterName: 'شين', spokenLetter: 'شِين', exampleWord: 'شمس', missingWordPrompt: '...مْس', emoji: '☀️' },
  { id: 'sad', letter: 'ص', letterName: 'صاد', spokenLetter: 'صَاد', exampleWord: 'صاروخ', missingWordPrompt: '...اروخ', emoji: '🚀' },
  { id: 'dad', letter: 'ض', letterName: 'ضاد', spokenLetter: 'ضَاد', exampleWord: 'ضفدع', missingWordPrompt: '...فْدع', emoji: '🐸' },
  { id: 'taa2', letter: 'ط', letterName: 'طاء', spokenLetter: 'طَاء', exampleWord: 'طائرة', missingWordPrompt: '...ائرة', emoji: '✈️' },
  { id: 'thaa2', letter: 'ظ', letterName: 'ظاء', spokenLetter: 'ظَاء', exampleWord: 'ظرف', missingWordPrompt: '...رْف', emoji: '✉️' },
  { id: 'ayn', letter: 'ع', letterName: 'عين', spokenLetter: 'عَيْن', exampleWord: 'عنب', missingWordPrompt: '...نَب', emoji: '🍇' },
  { id: 'ghayn', letter: 'غ', letterName: 'غين', spokenLetter: 'غَيْن', exampleWord: 'غيمة', missingWordPrompt: '...يْمة', emoji: '☁️' },
  { id: 'faa', letter: 'ف', letterName: 'فاء', spokenLetter: 'فَاء', exampleWord: 'فيل', missingWordPrompt: '...يل', emoji: '🐘' },
  { id: 'qaf', letter: 'ق', letterName: 'قاف', spokenLetter: 'قَاف', exampleWord: 'قمر', missingWordPrompt: '...مَر', emoji: '🌙' },
  { id: 'kaf', letter: 'ك', letterName: 'كاف', spokenLetter: 'كَاف', exampleWord: 'كتاب', missingWordPrompt: '...تَاب', emoji: '📖' },
  { id: 'lam', letter: 'ل', letterName: 'لام', spokenLetter: 'لَام', exampleWord: 'ليمون', missingWordPrompt: '...يمون', emoji: '🍋' },
  { id: 'meem', letter: 'م', letterName: 'ميم', spokenLetter: 'مِيم', exampleWord: 'موز', missingWordPrompt: '...وْز', emoji: '🍌' },
  { id: 'noon', letter: 'ن', letterName: 'نون', spokenLetter: 'نُون', exampleWord: 'نحلة', missingWordPrompt: '...حْلة', emoji: '🐝' },
  { id: 'haa2', letter: 'هـ', traceGlyph: 'ه', letterName: 'هاء', spokenLetter: 'هَاء', exampleWord: 'هدية', missingWordPrompt: '...دِيّة', emoji: '🎁' },
  { id: 'waw', letter: 'و', letterName: 'واو', spokenLetter: 'وَاو', exampleWord: 'وردة', missingWordPrompt: '...رْدة', emoji: '🌸' },
  { id: 'yaa', letter: 'ي', letterName: 'ياء', spokenLetter: 'يَاء', exampleWord: 'يد', missingWordPrompt: '...د', emoji: '✋' },
];

export const ARABIC_ALPHABET_DATA: ArabicLetterItem[] = RAW_ARABIC_LETTERS.map((item, idx) => {
  const colors = CALM_PALETTE[idx % CALM_PALETTE.length];
  return {
    id: item.id,
    letter: item.letter,
    traceGlyph: item.traceGlyph ?? item.letter,
    letterName: item.letterName,
    spokenLetter: item.spokenLetter,
    exampleWord: item.exampleWord,
    missingWordPrompt: item.missingWordPrompt,
    emoji: item.emoji,
    ...colors,
    rafiqIntro: `مرحباً يا صديقي! هذا حرف ${item.letterName} (${item.letter})، مثل كلمة «${item.exampleWord}».`,
  };
});

const RAW_ENGLISH_LETTERS: Array<{
  id: string;
  upper: string;
  lower: string;
  exampleWord: string;
  exampleWordArabicMeaning: string;
  missingWordPrompt: string;
  emoji: string;
}> = [
  { id: 'A', upper: 'A', lower: 'a', exampleWord: 'Apple', exampleWordArabicMeaning: 'تفاحة', missingWordPrompt: '_ p p l e', emoji: '🍎' },
  { id: 'B', upper: 'B', lower: 'b', exampleWord: 'Ball', exampleWordArabicMeaning: 'كرة', missingWordPrompt: '_ a l l', emoji: '⚽' },
  { id: 'C', upper: 'C', lower: 'c', exampleWord: 'Cat', exampleWordArabicMeaning: 'قطة', missingWordPrompt: '_ a t', emoji: '🐱' },
  { id: 'D', upper: 'D', lower: 'd', exampleWord: 'Dog', exampleWordArabicMeaning: 'كلب', missingWordPrompt: '_ o g', emoji: '🐶' },
  { id: 'E', upper: 'E', lower: 'e', exampleWord: 'Elephant', exampleWordArabicMeaning: 'فيل', missingWordPrompt: '_ l e p h a n t', emoji: '🐘' },
  { id: 'F', upper: 'F', lower: 'f', exampleWord: 'Fish', exampleWordArabicMeaning: 'سمكة', missingWordPrompt: '_ i s h', emoji: '🐟' },
  { id: 'G', upper: 'G', lower: 'g', exampleWord: 'Giraffe', exampleWordArabicMeaning: 'زرافة', missingWordPrompt: '_ i r a f f e', emoji: '🦒' },
  { id: 'H', upper: 'H', lower: 'h', exampleWord: 'House', exampleWordArabicMeaning: 'منزل', missingWordPrompt: '_ o u s e', emoji: '🏠' },
  { id: 'I', upper: 'I', lower: 'i', exampleWord: 'Ice cream', exampleWordArabicMeaning: 'مثلجات', missingWordPrompt: '_ c e  c r e a m', emoji: '🍦' },
  { id: 'J', upper: 'J', lower: 'j', exampleWord: 'Juice', exampleWordArabicMeaning: 'عصير', missingWordPrompt: '_ u i c e', emoji: '🧃' },
  { id: 'K', upper: 'K', lower: 'k', exampleWord: 'Kite', exampleWordArabicMeaning: 'طائرة ورقية', missingWordPrompt: '_ i t e', emoji: '🪁' },
  { id: 'L', upper: 'L', lower: 'l', exampleWord: 'Lion', exampleWordArabicMeaning: 'أسد', missingWordPrompt: '_ i o n', emoji: '🦁' },
  { id: 'M', upper: 'M', lower: 'm', exampleWord: 'Moon', exampleWordArabicMeaning: 'قمر', missingWordPrompt: '_ o o n', emoji: '🌙' },
  { id: 'N', upper: 'N', lower: 'n', exampleWord: 'Nest', exampleWordArabicMeaning: 'عش', missingWordPrompt: '_ e s t', emoji: '🪺' },
  { id: 'O', upper: 'O', lower: 'o', exampleWord: 'Orange', exampleWordArabicMeaning: 'برتقالة', missingWordPrompt: '_ r a n g e', emoji: '🍊' },
  { id: 'P', upper: 'P', lower: 'p', exampleWord: 'Penguin', exampleWordArabicMeaning: 'بطريق', missingWordPrompt: '_ e n g u i n', emoji: '🐧' },
  { id: 'Q', upper: 'Q', lower: 'q', exampleWord: 'Queen', exampleWordArabicMeaning: 'ملكة', missingWordPrompt: '_ u e e n', emoji: '👑' },
  { id: 'R', upper: 'R', lower: 'r', exampleWord: 'Rabbit', exampleWordArabicMeaning: 'أرنب', missingWordPrompt: '_ a b b i t', emoji: '🐰' },
  { id: 'S', upper: 'S', lower: 's', exampleWord: 'Sun', exampleWordArabicMeaning: 'شمس', missingWordPrompt: '_ u n', emoji: '☀️' },
  { id: 'T', upper: 'T', lower: 't', exampleWord: 'Tree', exampleWordArabicMeaning: 'شجرة', missingWordPrompt: '_ r e e', emoji: '🌳' },
  { id: 'U', upper: 'U', lower: 'u', exampleWord: 'Umbrella', exampleWordArabicMeaning: 'مظلة', missingWordPrompt: '_ m b r e l l a', emoji: '☂️' },
  { id: 'V', upper: 'V', lower: 'v', exampleWord: 'Violin', exampleWordArabicMeaning: 'كمان', missingWordPrompt: '_ i o l i n', emoji: '🎻' },
  { id: 'W', upper: 'W', lower: 'w', exampleWord: 'Whale', exampleWordArabicMeaning: 'حوت', missingWordPrompt: '_ h a l e', emoji: '🐳' },
  { id: 'X', upper: 'X', lower: 'x', exampleWord: 'Xylophone', exampleWordArabicMeaning: 'إكسيليفون', missingWordPrompt: '_ y l o p h o n e', emoji: '🎶' },
  { id: 'Y', upper: 'Y', lower: 'y', exampleWord: 'Yo-yo', exampleWordArabicMeaning: 'يويو', missingWordPrompt: '_ o - y o', emoji: '🪀' },
  { id: 'Z', upper: 'Z', lower: 'z', exampleWord: 'Zebra', exampleWordArabicMeaning: 'حمار وحشي', missingWordPrompt: '_ e b r a', emoji: '🦓' },
];

export const ENGLISH_ALPHABET_DATA: EnglishLetterItem[] = RAW_ENGLISH_LETTERS.map((item, idx) => {
  const colors = CALM_PALETTE[idx % CALM_PALETTE.length];
  return {
    ...item,
    spokenLetter: item.upper,
    ...colors,
    rafiqIntro: `أهلاً يا بطل! هذا الحرف الإنجليزي ${item.upper} (${item.lower})، ومثاله كلمة ${item.exampleWord} (${item.exampleWordArabicMeaning}).`,
  };
});

export const ARABIC_LEVELS: AlphabetLevelMeta[] = [
  {
    level: 1,
    title: 'المستوى ١: التعرف على الحروف',
    subtitle: 'اختر الحرف العربي الصحيح من البطاقات',
    typeLabel: 'تمييز الحرف',
    accentColor: '#4A90E2',
    softBg: '#EFF6FF',
    borderColor: '#BFDBFE',
  },
  {
    level: 2,
    title: 'المستوى ٢: استمع واختر الحرف الصحيح',
    subtitle: 'استمع إلى نطق الحرف العربي ثم اختر البطاقة المناسبة',
    typeLabel: 'استماع وتمييز',
    accentColor: '#4CAF50',
    softBg: '#F0FDF4',
    borderColor: '#BBF7D0',
  },
  {
    level: 3,
    title: 'المستوى ٣: طابق الحرف بالصورة',
    subtitle: 'اختر الحرف الذي تبدأ به الكلمة المصورة',
    typeLabel: 'مطابقة الصور',
    accentColor: '#F59E0B',
    softBg: '#FFFBEB',
    borderColor: '#FDE68A',
  },
  {
    level: 4,
    title: 'المستوى ٤: تتبع الحرف بالإصبع',
    subtitle: 'تدرّب على كتابة الحروف العربية بإصبعك خطوة بخطوة',
    typeLabel: 'الكتابة والتتبع',
    accentColor: '#7C69EF',
    softBg: '#F5F3FF',
    borderColor: '#DDD6FE',
  },
  {
    level: 5,
    title: 'المستوى ٥: التحدي الشامل للحروف',
    subtitle: 'أسئلة متنوعة: استماع، مطابقة صور، وإكمال الحرف الناقص',
    typeLabel: 'تحدي شامل',
    accentColor: '#E5534B',
    softBg: '#FEF2F2',
    borderColor: '#FECACA',
  },
];

export const ENGLISH_LEVELS: AlphabetLevelMeta[] = [
  {
    level: 1,
    title: 'المستوى ١: التعرف على الحروف الكبيرة',
    subtitle: 'اختر الحرف الإنجليزي الكبير الصحيح (A - Z)',
    typeLabel: 'Uppercase',
    accentColor: '#4A90E2',
    softBg: '#EFF6FF',
    borderColor: '#BFDBFE',
  },
  {
    level: 2,
    title: 'المستوى ٢: التعرف على الحروف الصغيرة',
    subtitle: 'اختر الحرف الإنجليزي الصغير المطابق (a - z)',
    typeLabel: 'Lowercase',
    accentColor: '#0EA5E9',
    softBg: '#F0F9FF',
    borderColor: '#BAE6FD',
  },
  {
    level: 3,
    title: 'المستوى ٣: استمع وحدد الحرف',
    subtitle: 'استمع للنطق الإنجليزي الصحيح واختر الحرف',
    typeLabel: 'استماع',
    accentColor: '#4CAF50',
    softBg: '#F0FDF4',
    borderColor: '#BBF7D0',
  },
  {
    level: 4,
    title: 'المستوى ٤: طابق الحرف بالكلمة المصورة',
    subtitle: 'طابق الحرف الإنجليزي مع الصورة والكلمة المناسبة',
    typeLabel: 'مطابقة',
    accentColor: '#F59E0B',
    softBg: '#FFFBEB',
    borderColor: '#FDE68A',
  },
  {
    level: 5,
    title: 'المستوى ٥: تتبع الحروف',
    subtitle: 'ارسم الحروف الإنجليزية الكبيرة والصغيرة بإصبعك',
    typeLabel: 'التتبع',
    accentColor: '#7C69EF',
    softBg: '#F5F3FF',
    borderColor: '#DDD6FE',
  },
  {
    level: 6,
    title: 'المستوى ٦: تحديات الحروف الشاملة',
    subtitle: 'تحدٍ متكامل يجمع الاستماع والمطابقة والحرف الناقص',
    typeLabel: 'تحدي شامل',
    accentColor: '#E5534B',
    softBg: '#FEF2F2',
    borderColor: '#FECACA',
  },
];

function pickDistractors<T extends { id: string }>(
  items: T[],
  targetIndex: number,
  count: number
): T[] {
  const result: T[] = [];
  const stepOffsets = [3, 7, 13, 19, 2, 11];
  for (const offset of stepOffsets) {
    if (result.length >= count) break;
    const candidate = items[(targetIndex + offset) % items.length];
    if (candidate.id !== items[targetIndex].id && !result.some((r) => r.id === candidate.id)) {
      result.push(candidate);
    }
  }
  return result;
}

function deterministicOrder<T>(arr: T[], seed: number): T[] {
  const copy = [...arr];
  const shift = seed % copy.length;
  return [...copy.slice(shift), ...copy.slice(0, shift)];
}

export function buildArabicLetterQuestions(target: ArabicLetterItem): AlphabetQuizQuestion[] {
  const idx = ARABIC_ALPHABET_DATA.findIndex((i) => i.id === target.id);
  const distractors = pickDistractors(ARABIC_ALPHABET_DATA, Math.max(0, idx), 2);
  const rawOptions = [target, ...distractors].map((item) => ({
    id: item.id,
    label: item.letter,
    sublabel: item.letterName,
  }));

  const listenOptions = deterministicOrder(rawOptions, idx + 1);
  const matchOptions = deterministicOrder(rawOptions, idx + 2);
  const missingOptions = deterministicOrder(rawOptions, idx);

  return [
    {
      id: `ar-${target.id}-listen`,
      language: 'ar',
      type: 'listen',
      promptArabic: `استمع جيداً واختر حرف ${target.letterName}:`,
      audioText: target.spokenLetter,
      correctId: target.id,
      options: listenOptions,
      starsReward: 5,
    },
    {
      id: `ar-${target.id}-match`,
      language: 'ar',
      type: 'match-picture',
      promptArabic: `أي حرف تبدأ به كلمة «${target.exampleWord}»؟`,
      visualEmoji: target.emoji,
      visualWord: target.exampleWord,
      audioText: target.exampleWord,
      correctId: target.id,
      options: matchOptions,
      starsReward: 5,
    },
    {
      id: `ar-${target.id}-missing`,
      language: 'ar',
      type: 'missing-letter',
      promptArabic: 'أكمل الحرف الناقص لتكوين الكلمة:',
      visualEmoji: target.emoji,
      visualWord: target.exampleWord,
      missingWordPrompt: target.missingWordPrompt,
      audioText: target.exampleWord,
      correctId: target.id,
      options: missingOptions,
      starsReward: 5,
    },
  ];
}

export function buildEnglishLetterQuestions(target: EnglishLetterItem): AlphabetQuizQuestion[] {
  const idx = ENGLISH_ALPHABET_DATA.findIndex((i) => i.id === target.id);
  const distractors = pickDistractors(ENGLISH_ALPHABET_DATA, Math.max(0, idx), 2);

  const upperOptions = deterministicOrder(
    [target, ...distractors].map((item) => ({
      id: item.id,
      label: item.upper,
      sublabel: item.lower,
    })),
    idx + 1
  );

  const listenOptions = deterministicOrder(
    [target, ...distractors].map((item) => ({
      id: item.id,
      label: `${item.upper} ${item.lower}`,
    })),
    idx + 2
  );

  const missingOptions = deterministicOrder(
    [target, ...distractors].map((item) => ({
      id: item.id,
      label: item.upper,
      sublabel: item.exampleWord,
    })),
    idx
  );

  return [
    {
      id: `en-${target.id}-listen`,
      language: 'en',
      type: 'listen',
      promptArabic: 'استمع إلى الحرف الإنجليزي ثم اختر البطاقة الصحيحة:',
      audioText: target.spokenLetter,
      correctId: target.id,
      options: listenOptions,
      starsReward: 5,
    },
    {
      id: `en-${target.id}-match`,
      language: 'en',
      type: 'match-picture',
      promptArabic: `اختر الحرف الذي تبدأ به كلمة ${target.exampleWord} (${target.exampleWordArabicMeaning}):`,
      visualEmoji: target.emoji,
      visualWord: target.exampleWord,
      audioText: target.exampleWord,
      correctId: target.id,
      options: upperOptions,
      starsReward: 5,
    },
    {
      id: `en-${target.id}-missing`,
      language: 'en',
      type: 'missing-letter',
      promptArabic: 'اختر الحرف الناقص لإكمال الكلمة:',
      visualEmoji: target.emoji,
      visualWord: target.exampleWord,
      missingWordPrompt: target.missingWordPrompt,
      audioText: target.exampleWord,
      correctId: target.id,
      options: missingOptions,
      starsReward: 5,
    },
  ];
}

export function buildArabicLevelQuestions(level: number): AlphabetQuizQuestion[] {
  // Select 5 diverse, clear letters per level across the alphabet
  const sampleIndices = [0, 2, 5, 11, 20, 1, 4, 12, 19, 24, 3, 7, 14, 17, 26];
  const offset = (level - 1) * 3;
  const chosenLetters = Array.from({ length: 5 }, (_, k) => {
    const idx = sampleIndices[(offset + k) % sampleIndices.length] % ARABIC_ALPHABET_DATA.length;
    return ARABIC_ALPHABET_DATA[idx];
  });

  return chosenLetters.map((item, qIdx) => {
    const idx = ARABIC_ALPHABET_DATA.findIndex((i) => i.id === item.id);
    const distractors = pickDistractors(ARABIC_ALPHABET_DATA, idx, 2);
    const options = deterministicOrder(
      [item, ...distractors].map((d) => ({
        id: d.id,
        label: d.letter,
        sublabel: d.letterName,
      })),
      idx + level + qIdx
    );

    if (level === 1) {
      return {
        id: `ar-lvl1-${item.id}`,
        language: 'ar',
        type: 'select',
        promptArabic: `أين حرف ${item.letterName}؟`,
        audioText: item.spokenLetter,
        correctId: item.id,
        options,
        starsReward: 5,
      };
    }

    if (level === 2) {
      return {
        id: `ar-lvl2-${item.id}`,
        language: 'ar',
        type: 'listen',
        promptArabic: 'استمع إلى الصوت واختر الحرف العربي الصحيح:',
        audioText: item.spokenLetter,
        correctId: item.id,
        options,
        starsReward: 5,
      };
    }

    if (level === 3) {
      return {
        id: `ar-lvl3-${item.id}`,
        language: 'ar',
        type: 'match-picture',
        promptArabic: `طابق الصورة بالحرف: «${item.exampleWord}»`,
        visualEmoji: item.emoji,
        visualWord: item.exampleWord,
        audioText: item.exampleWord,
        correctId: item.id,
        options,
        starsReward: 5,
      };
    }

    if (level === 4) {
      return {
        id: `ar-lvl4-${item.id}`,
        language: 'ar',
        type: 'trace',
        promptArabic: `تتبع حرف ${item.letterName} (${item.letter}) بإصبعك على اللوحة:`,
        visualEmoji: item.emoji,
        visualWord: item.exampleWord,
        audioText: item.spokenLetter,
        traceGlyph: item.traceGlyph,
        correctId: item.id,
        options,
        starsReward: 5,
      };
    }

    // Level 5: Mixed challenge (rotates listen, match-picture, missing-letter)
    const mode = qIdx % 3;
    if (mode === 0) {
      return {
        id: `ar-lvl5-${item.id}`,
        language: 'ar',
        type: 'missing-letter',
        promptArabic: 'أكمل الحرف الناقص في الكلمة:',
        visualEmoji: item.emoji,
        visualWord: item.exampleWord,
        missingWordPrompt: item.missingWordPrompt,
        audioText: item.exampleWord,
        correctId: item.id,
        options,
        starsReward: 5,
      };
    }
    if (mode === 1) {
      return {
        id: `ar-lvl5-${item.id}`,
        language: 'ar',
        type: 'listen',
        promptArabic: 'استمع واختر الحرف المناسب:',
        audioText: item.spokenLetter,
        correctId: item.id,
        options,
        starsReward: 5,
      };
    }
    return {
      id: `ar-lvl5-${item.id}`,
      language: 'ar',
      type: 'match-picture',
      promptArabic: `أي حرف تبدأ به كلمة «${item.exampleWord}»؟`,
      visualEmoji: item.emoji,
      visualWord: item.exampleWord,
      audioText: item.exampleWord,
      correctId: item.id,
      options,
      starsReward: 5,
    };
  });
}

export function buildEnglishLevelQuestions(level: number): AlphabetQuizQuestion[] {
  const sampleIndices = [0, 1, 2, 4, 5, 3, 7, 11, 12, 18, 6, 14, 15, 19, 25];
  const offset = (level - 1) * 3;
  const chosenLetters = Array.from({ length: 5 }, (_, k) => {
    const idx = sampleIndices[(offset + k) % sampleIndices.length] % ENGLISH_ALPHABET_DATA.length;
    return ENGLISH_ALPHABET_DATA[idx];
  });

  return chosenLetters.map((item, qIdx) => {
    const idx = ENGLISH_ALPHABET_DATA.findIndex((i) => i.id === item.id);
    const distractors = pickDistractors(ENGLISH_ALPHABET_DATA, idx, 2);

    if (level === 1) {
      return {
        id: `en-lvl1-${item.id}`,
        language: 'en',
        type: 'select',
        promptArabic: `اختر الحرف الكبير المطابق للصورة (${item.exampleWord}):`,
        visualEmoji: item.emoji,
        visualWord: item.exampleWord,
        audioText: item.spokenLetter,
        correctId: item.id,
        options: deterministicOrder(
          [item, ...distractors].map((d) => ({ id: d.id, label: d.upper })),
          idx + qIdx
        ),
        starsReward: 5,
      };
    }

    if (level === 2) {
      return {
        id: `en-lvl2-${item.id}`,
        language: 'en',
        type: 'select',
        promptArabic: `اختر الحرف الصغير (Lowercase) المطابق للحرف ${item.upper}:`,
        audioText: item.spokenLetter,
        correctId: item.id,
        options: deterministicOrder(
          [item, ...distractors].map((d) => ({ id: d.id, label: d.lower })),
          idx + qIdx + 1
        ),
        starsReward: 5,
      };
    }

    if (level === 3) {
      return {
        id: `en-lvl3-${item.id}`,
        language: 'en',
        type: 'listen',
        promptArabic: 'استمع إلى الحرف الإنجليزي واختر الإجابة الصحيحة:',
        audioText: item.spokenLetter,
        correctId: item.id,
        options: deterministicOrder(
          [item, ...distractors].map((d) => ({ id: d.id, label: `${d.upper} ${d.lower}` })),
          idx + qIdx + 2
        ),
        starsReward: 5,
      };
    }

    if (level === 4) {
      return {
        id: `en-lvl4-${item.id}`,
        language: 'en',
        type: 'match-picture',
        promptArabic: `طابق الصورة والكلمة (${item.exampleWord}) بالحرف الصحيح:`,
        visualEmoji: item.emoji,
        visualWord: item.exampleWord,
        audioText: item.exampleWord,
        correctId: item.id,
        options: deterministicOrder(
          [item, ...distractors].map((d) => ({ id: d.id, label: d.upper, sublabel: d.lower })),
          idx + qIdx
        ),
        starsReward: 5,
      };
    }

    if (level === 5) {
      return {
        id: `en-lvl5-${item.id}`,
        language: 'en',
        type: 'trace',
        promptArabic: `تتبع الحرف ${item.upper} / ${item.lower} بإصبعك:`,
        visualEmoji: item.emoji,
        visualWord: item.exampleWord,
        audioText: item.spokenLetter,
        traceGlyph: item.upper,
        traceSecondaryGlyph: item.lower,
        correctId: item.id,
        options: [],
        starsReward: 5,
      };
    }

    // Level 6: Complete mixed challenge
    const options = deterministicOrder(
      [item, ...distractors].map((d) => ({ id: d.id, label: `${d.upper} ${d.lower}` })),
      idx + qIdx
    );
    const mode = qIdx % 3;
    if (mode === 0) {
      return {
        id: `en-lvl6-${item.id}`,
        language: 'en',
        type: 'missing-letter',
        promptArabic: 'اختر الحرف الناقص لإكمال الكلمة الإنجليزية:',
        visualEmoji: item.emoji,
        visualWord: item.exampleWord,
        missingWordPrompt: item.missingWordPrompt,
        audioText: item.exampleWord,
        correctId: item.id,
        options,
        starsReward: 5,
      };
    }
    if (mode === 1) {
      return {
        id: `en-lvl6-${item.id}`,
        language: 'en',
        type: 'listen',
        promptArabic: 'استمع وحدد الحرف الصحيح:',
        audioText: item.spokenLetter,
        correctId: item.id,
        options,
        starsReward: 5,
      };
    }
    return {
      id: `en-lvl6-${item.id}`,
      language: 'en',
      type: 'match-picture',
      promptArabic: `أي حرف تبدأ به كلمة ${item.exampleWord}؟`,
      visualEmoji: item.emoji,
      visualWord: item.exampleWord,
      audioText: item.exampleWord,
      correctId: item.id,
      options,
      starsReward: 5,
    };
  });
}
