import { WordBuildingDifficulty, WordBuildingGameMode } from '../types/rafiq';

export interface WordBuildingItem {
  id: string;
  word: string;
  language: 'ar' | 'en';
  emoji: string;
  arabicMeaning: string;
  hintText: string;
  difficulty?: WordBuildingDifficulty;
  accentColor: string;
  softBg: string;
  borderColor: string;
}

export interface ScrambledLevelConfig {
  id: WordBuildingDifficulty;
  title: string;
  subtitle: string;
  letterRangeLabel: string;
  unlockRequirementText: string;
  accentColor: string;
  softBg: string;
  borderColor: string;
}

export interface WordBuildingGameCard {
  id: WordBuildingGameMode;
  title: string;
  shortTitle: string;
  subtitle: string;
  emoji: string;
  accentColor: string;
  softBg: string;
  borderColor: string;
}

export interface LetterTileItem {
  tileId: string;
  char: string;
  originalIndex: number;
}

export const WORD_BUILDING_GAMES: WordBuildingGameCard[] = [
  {
    id: 'arabic-build',
    title: 'كوّن الكلمة',
    shortTitle: 'كوّن الكلمة',
    subtitle: 'شاهد الصورة ورتّب الحروف العربية لتكوين الكلمة الصحيحة',
    emoji: '🧩',
    accentColor: '#4A90E2',
    softBg: '#EFF6FF',
    borderColor: '#BFDBFE',
  },
  {
    id: 'scrambled',
    title: 'رتب الحروف',
    shortTitle: 'رتب الحروف',
    subtitle: '٣ مستويات متدرجة من كلمتين إلى ٦ حروف مع فتح المستويات تدريجياً',
    emoji: '🔀',
    accentColor: '#16A34A',
    softBg: '#F0FDF4',
    borderColor: '#BBF7D0',
  },
  {
    id: 'listen-build',
    title: 'اسمع وكوّن',
    shortTitle: 'اسمع وكوّن',
    subtitle: 'استمع لنطق الكلمة بالعربية واختر الحروف لتكوينها بهدوء',
    emoji: '🔊',
    accentColor: '#7C3AED',
    softBg: '#F5F3FF',
    borderColor: '#DDD6FE',
  },
  {
    id: 'english-build',
    title: 'كوّن الكلمات الإنجليزية',
    shortTitle: 'كلمات إنجليزية',
    subtitle: 'تعلّم تكوين كلمات إنجليزية بسيطة من اليسار إلى اليمين بالصوت والصور',
    emoji: '🔤',
    accentColor: '#D97706',
    softBg: '#FFFBEB',
    borderColor: '#FDE68A',
  },
];

// Game 1: Arabic Word Building (All 10 requested examples)
export const ARABIC_BUILD_WORDS: WordBuildingItem[] = [
  {
    id: 'ar-cat',
    word: 'قطة',
    language: 'ar',
    emoji: '🐱',
    arabicMeaning: 'حيوان أليف لطيف',
    hintText: 'حيوان أليف صغير يقول مياو وتبدأ بحرف القاف',
    accentColor: '#4A90E2',
    softBg: '#EFF6FF',
    borderColor: '#BFDBFE',
  },
  {
    id: 'ar-apple',
    word: 'تفاحة',
    language: 'ar',
    emoji: '🍎',
    arabicMeaning: 'فاكهة حمراء لذيذة',
    hintText: 'فاكهة حمراء مقرمشة تبدأ بحرف التاء',
    accentColor: '#E5534B',
    softBg: '#FEF2F2',
    borderColor: '#FECACA',
  },
  {
    id: 'ar-lion',
    word: 'أسد',
    language: 'ar',
    emoji: '🦁',
    arabicMeaning: 'ملك الغابة القوي',
    hintText: 'ملك الغابة القوي ويبدأ بحرف الألف',
    accentColor: '#D97706',
    softBg: '#FFFBEB',
    borderColor: '#FDE68A',
  },
  {
    id: 'ar-pen',
    word: 'قلم',
    language: 'ar',
    emoji: '✏️',
    arabicMeaning: 'نكتب ونرسم به',
    hintText: 'أداة نكتب ونرسم بها وتبدأ بحرف القاف',
    accentColor: '#0EA5E9',
    softBg: '#F0F9FF',
    borderColor: '#BAE6FD',
  },
  {
    id: 'ar-book',
    word: 'كتاب',
    language: 'ar',
    emoji: '📖',
    arabicMeaning: 'نقرأ فيه القصص والدروس',
    hintText: 'نقرأ فيه القصص المفيدة ويبدأ بحرف الكاف',
    accentColor: '#7C3AED',
    softBg: '#F5F3FF',
    borderColor: '#DDD6FE',
  },
  {
    id: 'ar-house',
    word: 'بيت',
    language: 'ar',
    emoji: '🏠',
    arabicMeaning: 'المكان الذي نعيش فيه',
    hintText: 'المكان الدافئ الذي نسكن فيه مع عائلتنا',
    accentColor: '#16A34A',
    softBg: '#F0FDF4',
    borderColor: '#BBF7D0',
  },
  {
    id: 'ar-sun',
    word: 'شمس',
    language: 'ar',
    emoji: '☀️',
    arabicMeaning: 'تضيء السماء في الصباح',
    hintText: 'تشرق في السماء وتمنحنا الدفء والضوء',
    accentColor: '#CA8A04',
    softBg: '#FEFCE8',
    borderColor: '#FDE047',
  },
  {
    id: 'ar-door',
    word: 'باب',
    language: 'ar',
    emoji: '🚪',
    arabicMeaning: 'نفتحه للدخول إلى الغرفة',
    hintText: 'نفتحه عندما ندخل المنزل ويبدأ وينتهي بحرف الباء',
    accentColor: '#B45309',
    softBg: '#FFF7ED',
    borderColor: '#FED7AA',
  },
  {
    id: 'ar-fish',
    word: 'سمكة',
    language: 'ar',
    emoji: '🐟',
    arabicMeaning: 'تسبح في الماء',
    hintText: 'كائن لطيف يسبح في البحر ويبدأ بحرف السين',
    accentColor: '#0284C7',
    softBg: '#E0F2FE',
    borderColor: '#7DD3FC',
  },
  {
    id: 'ar-rose',
    word: 'وردة',
    language: 'ar',
    emoji: '🌹',
    arabicMeaning: 'زهرة جميلة الرائحة',
    hintText: 'زهرة ملونة رائحتها عطرة وتبدأ بحرف الواو',
    accentColor: '#DB2777',
    softBg: '#FDF2F8',
    borderColor: '#FBCFE8',
  },
];

// Game 2: Scrambled Letters with 3 progressive difficulty levels
export const SCRAMBLED_LEVEL_CONFIGS: ScrambledLevelConfig[] = [
  {
    id: 'easy',
    title: 'المستوى السهل',
    subtitle: 'كلمات قصيرة وواضحة للمبتدئين',
    letterRangeLabel: '٢–٣ حروف',
    unlockRequirementText: 'مفتوح دائماً للبدء',
    accentColor: '#16A34A',
    softBg: '#F0FDF4',
    borderColor: '#BBF7D0',
  },
  {
    id: 'medium',
    title: 'المستوى المتوسط',
    subtitle: 'كلمات جميلة مكوّنة من أربعة حروف',
    letterRangeLabel: '٤ حروف',
    unlockRequirementText: 'يُفتح تلقائياً عند إكمال كلمات المستوى السهل',
    accentColor: '#4A90E2',
    softBg: '#EFF6FF',
    borderColor: '#BFDBFE',
  },
  {
    id: 'advanced',
    title: 'المستوى المتقدم',
    subtitle: 'كلمات أطول لتعزيز التركيز والمهارة',
    letterRangeLabel: '٥–٦ حروف',
    unlockRequirementText: 'يُفتح تلقائياً عند إكمال كلمات المستوى المتوسط',
    accentColor: '#7C3AED',
    softBg: '#F5F3FF',
    borderColor: '#DDD6FE',
  },
];

export const SCRAMBLED_WORDS_BY_LEVEL: Record<WordBuildingDifficulty, WordBuildingItem[]> = {
  easy: [
    {
      id: 'scr-easy-dad',
      word: 'أب',
      language: 'ar',
      emoji: '👨',
      arabicMeaning: 'والدي العزيز',
      hintText: 'كلمة من حرفين تبدأ بحرف الألف وتنتهي بالباء',
      difficulty: 'easy',
      accentColor: '#16A34A',
      softBg: '#F0FDF4',
      borderColor: '#BBF7D0',
    },
    {
      id: 'scr-easy-hand',
      word: 'يد',
      language: 'ar',
      emoji: '✋',
      arabicMeaning: 'نلعب ونمسك بها الأشياء',
      hintText: 'جزء من جسمنا نلوّح به، من حرفين: الياء والدال',
      difficulty: 'easy',
      accentColor: '#0EA5E9',
      softBg: '#F0F9FF',
      borderColor: '#BAE6FD',
    },
    {
      id: 'scr-easy-lion',
      word: 'أسد',
      language: 'ar',
      emoji: '🦁',
      arabicMeaning: 'ملك الغابة',
      hintText: 'يبدأ بحرف الألف ثم السين ثم الدال',
      difficulty: 'easy',
      accentColor: '#D97706',
      softBg: '#FFFBEB',
      borderColor: '#FDE68A',
    },
    {
      id: 'scr-easy-cat',
      word: 'قطة',
      language: 'ar',
      emoji: '🐱',
      arabicMeaning: 'حيوان أليف',
      hintText: 'القاف ثم الطاء ثم التاء المربوطة',
      difficulty: 'easy',
      accentColor: '#4A90E2',
      softBg: '#EFF6FF',
      borderColor: '#BFDBFE',
    },
    {
      id: 'scr-easy-sun',
      word: 'شمس',
      language: 'ar',
      emoji: '☀️',
      arabicMeaning: 'تضيء النهار',
      hintText: 'الشين ثم الميم ثم السين',
      difficulty: 'easy',
      accentColor: '#CA8A04',
      softBg: '#FEFCE8',
      borderColor: '#FDE047',
    },
  ],
  medium: [
    {
      id: 'scr-med-book',
      word: 'كتاب',
      language: 'ar',
      emoji: '📖',
      arabicMeaning: 'نقرأ فيه القصص',
      hintText: 'الكاف ثم التاء ثم الألف ثم الباء',
      difficulty: 'medium',
      accentColor: '#4A90E2',
      softBg: '#EFF6FF',
      borderColor: '#BFDBFE',
    },
    {
      id: 'scr-med-fish',
      word: 'سمكة',
      language: 'ar',
      emoji: '🐟',
      arabicMeaning: 'تعيش في الماء',
      hintText: 'السين ثم الميم ثم الكاف ثم التاء المربوطة',
      difficulty: 'medium',
      accentColor: '#0284C7',
      softBg: '#E0F2FE',
      borderColor: '#7DD3FC',
    },
    {
      id: 'scr-med-rose',
      word: 'وردة',
      language: 'ar',
      emoji: '🌹',
      arabicMeaning: 'زهرة جميلة',
      hintText: 'الواو ثم الراء ثم الدال ثم التاء المربوطة',
      difficulty: 'medium',
      accentColor: '#DB2777',
      softBg: '#FDF2F8',
      borderColor: '#FBCFE8',
    },
    {
      id: 'scr-med-tree',
      word: 'شجرة',
      language: 'ar',
      emoji: '🌳',
      arabicMeaning: 'خضراء ولها أوراق',
      hintText: 'الشين ثم الجيم ثم الراء ثم التاء المربوطة',
      difficulty: 'medium',
      accentColor: '#16A34A',
      softBg: '#F0FDF4',
      borderColor: '#BBF7D0',
    },
    {
      id: 'scr-med-banana',
      word: 'موزة',
      language: 'ar',
      emoji: '🍌',
      arabicMeaning: 'فاكهة صفراء حلوة',
      hintText: 'الميم ثم الواو ثم الزاي ثم التاء المربوطة',
      difficulty: 'medium',
      accentColor: '#CA8A04',
      softBg: '#FEFCE8',
      borderColor: '#FDE047',
    },
  ],
  advanced: [
    {
      id: 'scr-adv-apple',
      word: 'تفاحة',
      language: 'ar',
      emoji: '🍎',
      arabicMeaning: 'فاكهة حمراء شهية',
      hintText: 'تبدأ بالتاء وتنتهي بالتاء المربوطة (٥ حروف)',
      difficulty: 'advanced',
      accentColor: '#E5534B',
      softBg: '#FEF2F2',
      borderColor: '#FECACA',
    },
    {
      id: 'scr-adv-bird',
      word: 'عصفور',
      language: 'ar',
      emoji: '🐦',
      arabicMeaning: 'طائر صغير يغرد',
      hintText: 'طائر صغير يطير ويغرد ويبدأ بحرف العين (٥ حروف)',
      difficulty: 'advanced',
      accentColor: '#0EA5E9',
      softBg: '#F0F9FF',
      borderColor: '#BAE6FD',
    },
    {
      id: 'scr-adv-car',
      word: 'سيارة',
      language: 'ar',
      emoji: '🚗',
      arabicMeaning: 'وسيلة نقل سريعة',
      hintText: 'مركبة ذات عجلات تبدأ بحرف السين (٥ حروف)',
      difficulty: 'advanced',
      accentColor: '#7C3AED',
      softBg: '#F5F3FF',
      borderColor: '#DDD6FE',
    },
    {
      id: 'scr-adv-butterfly',
      word: 'فراشة',
      language: 'ar',
      emoji: '🦋',
      arabicMeaning: 'تطير بأجنحة ملونة',
      hintText: 'جميلة تطير فوق الورود وتبدأ بحرف الفاء (٥ حروف)',
      difficulty: 'advanced',
      accentColor: '#DB2777',
      softBg: '#FDF2F8',
      borderColor: '#FBCFE8',
    },
    {
      id: 'scr-adv-orange',
      word: 'برتقال',
      language: 'ar',
      emoji: '🍊',
      arabicMeaning: 'فاكهة لذيذة وغنية بالفيتامين',
      hintText: 'فاكهة بلون برتقالي تبدأ بالباء وتنتهي باللام (٦ حروف)',
      difficulty: 'advanced',
      accentColor: '#EA580C',
      softBg: '#FFF7ED',
      borderColor: '#FED7AA',
    },
    {
      id: 'scr-adv-school',
      word: 'مدرسة',
      language: 'ar',
      emoji: '🏫',
      arabicMeaning: 'المكان الذي نتعلم فيه مع أصدقائنا',
      hintText: 'تبدأ بحرف الميم وتنتهي بالتاء المربوطة (٥ حروف)',
      difficulty: 'advanced',
      accentColor: '#4A90E2',
      softBg: '#EFF6FF',
      borderColor: '#BFDBFE',
    },
  ],
};

// Game 3: Listen and Build (Arabic TTS)
export const LISTEN_BUILD_WORDS: WordBuildingItem[] = [
  {
    id: 'lis-moon',
    word: 'قمر',
    language: 'ar',
    emoji: '🌙',
    arabicMeaning: 'يضيء السماء في الليل',
    hintText: 'يظهر في السماء ليلاً ويبدأ بحرف القاف',
    accentColor: '#6366F1',
    softBg: '#EEF2FF',
    borderColor: '#C7D2FE',
  },
  {
    id: 'lis-star',
    word: 'نجم',
    language: 'ar',
    emoji: '⭐',
    arabicMeaning: 'يلمع في السماء',
    hintText: 'يلمع في الليل ويبدأ بحرف النون',
    accentColor: '#CA8A04',
    softBg: '#FEFCE8',
    borderColor: '#FDE047',
  },
  {
    id: 'lis-camel',
    word: 'جمل',
    language: 'ar',
    emoji: '🐪',
    arabicMeaning: 'سفينة الصحراء',
    hintText: 'حيوان يعيش في الصحراء ويبدأ بحرف الجيم',
    accentColor: '#B45309',
    softBg: '#FFF7ED',
    borderColor: '#FED7AA',
  },
  {
    id: 'lis-duck',
    word: 'بطة',
    language: 'ar',
    emoji: '🦆',
    arabicMeaning: 'تسبح في البحيرة',
    hintText: 'طائر يسبح في البحيرة ويبدأ بحرف الباء',
    accentColor: '#16A34A',
    softBg: '#F0FDF4',
    borderColor: '#BBF7D0',
  },
  {
    id: 'lis-ball',
    word: 'كرة',
    language: 'ar',
    emoji: '⚽',
    arabicMeaning: 'نلعب بها في الحديقة',
    hintText: 'شكلها دائري ونلعب بها في الملعب، تبدأ بحرف الكاف',
    accentColor: '#0284C7',
    softBg: '#E0F2FE',
    borderColor: '#7DD3FC',
  },
  {
    id: 'lis-milk',
    word: 'حليب',
    language: 'ar',
    emoji: '🥛',
    arabicMeaning: 'شراب أبيض مغذٍّ',
    hintText: 'مشروب أبيض مفيد للعظام ويبدأ بحرف الحاء',
    accentColor: '#4A90E2',
    softBg: '#EFF6FF',
    borderColor: '#BFDBFE',
  },
  {
    id: 'lis-horse',
    word: 'حصان',
    language: 'ar',
    emoji: '🐴',
    arabicMeaning: 'يجري بسرعة كبيرة',
    hintText: 'حيوان سريع وجميل يبدأ بحرف الحاء',
    accentColor: '#7C3AED',
    softBg: '#F5F3FF',
    borderColor: '#DDD6FE',
  },
  {
    id: 'lis-bread',
    word: 'خبز',
    language: 'ar',
    emoji: '🍞',
    arabicMeaning: 'طعام دافئ على المائدة',
    hintText: 'طعام لذيذ نضعه في السندوتش ويبدأ بحرف الخاء',
    accentColor: '#D97706',
    softBg: '#FFFBEB',
    borderColor: '#FDE68A',
  },
];

// Game 4: English Word Building (All 10 requested examples, LTR ordering)
export const ENGLISH_BUILD_WORDS: WordBuildingItem[] = [
  {
    id: 'en-cat',
    word: 'CAT',
    language: 'en',
    emoji: '🐱',
    arabicMeaning: 'قطة',
    hintText: 'تبدأ بحرف C ثم A ثم T',
    accentColor: '#4A90E2',
    softBg: '#EFF6FF',
    borderColor: '#BFDBFE',
  },
  {
    id: 'en-dog',
    word: 'DOG',
    language: 'en',
    emoji: '🐶',
    arabicMeaning: 'كلب',
    hintText: 'تبدأ بحرف D ثم O ثم G',
    accentColor: '#D97706',
    softBg: '#FFFBEB',
    borderColor: '#FDE68A',
  },
  {
    id: 'en-sun',
    word: 'SUN',
    language: 'en',
    emoji: '☀️',
    arabicMeaning: 'شمس',
    hintText: 'تبدأ بحرف S ثم U ثم N',
    accentColor: '#CA8A04',
    softBg: '#FEFCE8',
    borderColor: '#FDE047',
  },
  {
    id: 'en-ball',
    word: 'BALL',
    language: 'en',
    emoji: '⚽',
    arabicMeaning: 'كرة',
    hintText: 'تبدأ بحرف B وتنتهي بحرفي L',
    accentColor: '#16A34A',
    softBg: '#F0FDF4',
    borderColor: '#BBF7D0',
  },
  {
    id: 'en-fish',
    word: 'FISH',
    language: 'en',
    emoji: '🐟',
    arabicMeaning: 'سمكة',
    hintText: 'تبدأ بحرف F ثم I ثم S ثم H',
    accentColor: '#0284C7',
    softBg: '#E0F2FE',
    borderColor: '#7DD3FC',
  },
  {
    id: 'en-apple',
    word: 'APPLE',
    language: 'en',
    emoji: '🍎',
    arabicMeaning: 'تفاحة',
    hintText: 'تبدأ بحرف A وتنتهي بحرف E (٥ حروف)',
    accentColor: '#E5534B',
    softBg: '#FEF2F2',
    borderColor: '#FECACA',
  },
  {
    id: 'en-book',
    word: 'BOOK',
    language: 'en',
    emoji: '📖',
    arabicMeaning: 'كتاب',
    hintText: 'تبدأ بحرف B وتحتوي على حرفي O في الوسط',
    accentColor: '#7C3AED',
    softBg: '#F5F3FF',
    borderColor: '#DDD6FE',
  },
  {
    id: 'en-tree',
    word: 'TREE',
    language: 'en',
    emoji: '🌳',
    arabicMeaning: 'شجرة',
    hintText: 'تبدأ بحرف T وتنتهي بحرفي E',
    accentColor: '#15803D',
    softBg: '#F0FDF4',
    borderColor: '#86EFAC',
  },
  {
    id: 'en-star',
    word: 'STAR',
    language: 'en',
    emoji: '⭐',
    arabicMeaning: 'نجمة',
    hintText: 'تبدأ بحرف S ثم T ثم A ثم R',
    accentColor: '#B45309',
    softBg: '#FFF7ED',
    borderColor: '#FED7AA',
  },
  {
    id: 'en-house',
    word: 'HOUSE',
    language: 'en',
    emoji: '🏠',
    arabicMeaning: 'بيت',
    hintText: 'تبدأ بحرف H وتنتهي بحرف E (٥ حروف)',
    accentColor: '#4F46E5',
    softBg: '#EEF2FF',
    borderColor: '#C7D2FE',
  },
];

/**
 * Produces deterministic scrambled letter tiles that never match the original word order.
 */
export function getScrambledTiles(word: string, seedKey: string): LetterTileItem[] {
  const chars = Array.from(word);
  const tiles: LetterTileItem[] = chars.map((char, index) => ({
    tileId: `${seedKey}-tile-${index}`,
    char,
    originalIndex: index,
  }));

  if (chars.length <= 1 || new Set(chars).size <= 1) {
    return tiles;
  }

  // Deterministic hash from seedKey
  let hash = 0;
  for (let i = 0; i < seedKey.length; i += 1) {
    hash = (hash * 31 + seedKey.charCodeAt(i)) >>> 0;
  }

  const arranged = [...tiles];
  for (let i = arranged.length - 1; i > 0; i -= 1) {
    hash = (hash * 1664525 + 1013904223) >>> 0;
    const j = hash % (i + 1);
    const tmp = arranged[i];
    arranged[i] = arranged[j];
    arranged[j] = tmp;
  }

  // Guarantee scrambled order differs from target word
  if (arranged.map((t) => t.char).join('') === word) {
    for (let i = 0; i < arranged.length - 1; i += 1) {
      if (arranged[i].char !== arranged[i + 1].char) {
        const tmp = arranged[i];
        arranged[i] = arranged[i + 1];
        arranged[i + 1] = tmp;
        break;
      }
    }
  }

  return arranged;
}
