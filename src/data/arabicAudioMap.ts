export interface ArabicAudioEntry {
  key: string;
  kind: 'letter' | 'word';
  arabicText: string;
  spokenText: string;
  mp3Path: string;
}

export const ARABIC_LETTERS_AUDIO_MAP: Record<string, ArabicAudioEntry> = {
  alif: { key: 'alif', kind: 'letter', arabicText: 'أ', spokenText: 'أَلِف', mp3Path: '/audio/arabic/letters/alif.mp3' },
  baa: { key: 'baa', kind: 'letter', arabicText: 'ب', spokenText: 'بَاء', mp3Path: '/audio/arabic/letters/baa.mp3' },
  taa: { key: 'taa', kind: 'letter', arabicText: 'ت', spokenText: 'تَاء', mp3Path: '/audio/arabic/letters/taa.mp3' },
  thaa: { key: 'thaa', kind: 'letter', arabicText: 'ث', spokenText: 'ثَاء', mp3Path: '/audio/arabic/letters/thaa.mp3' },
  jeem: { key: 'jeem', kind: 'letter', arabicText: 'ج', spokenText: 'جِيم', mp3Path: '/audio/arabic/letters/jeem.mp3' },
  haa: { key: 'haa', kind: 'letter', arabicText: 'ح', spokenText: 'حَاء', mp3Path: '/audio/arabic/letters/haa.mp3' },
  khaa: { key: 'khaa', kind: 'letter', arabicText: 'خ', spokenText: 'خَاء', mp3Path: '/audio/arabic/letters/khaa.mp3' },
  dal: { key: 'dal', kind: 'letter', arabicText: 'د', spokenText: 'دَال', mp3Path: '/audio/arabic/letters/dal.mp3' },
  thal: { key: 'thal', kind: 'letter', arabicText: 'ذ', spokenText: 'ذَال', mp3Path: '/audio/arabic/letters/thal.mp3' },
  raa: { key: 'raa', kind: 'letter', arabicText: 'ر', spokenText: 'رَاء', mp3Path: '/audio/arabic/letters/raa.mp3' },
  zay: { key: 'zay', kind: 'letter', arabicText: 'ز', spokenText: 'زَاي', mp3Path: '/audio/arabic/letters/zay.mp3' },
  seen: { key: 'seen', kind: 'letter', arabicText: 'س', spokenText: 'سِين', mp3Path: '/audio/arabic/letters/seen.mp3' },
  sheen: { key: 'sheen', kind: 'letter', arabicText: 'ش', spokenText: 'شِين', mp3Path: '/audio/arabic/letters/sheen.mp3' },
  sad: { key: 'sad', kind: 'letter', arabicText: 'ص', spokenText: 'صَاد', mp3Path: '/audio/arabic/letters/sad.mp3' },
  dad: { key: 'dad', kind: 'letter', arabicText: 'ض', spokenText: 'ضَاد', mp3Path: '/audio/arabic/letters/dad.mp3' },
  taa2: { key: 'taa2', kind: 'letter', arabicText: 'ط', spokenText: 'طَاء', mp3Path: '/audio/arabic/letters/taa2.mp3' },
  thaa2: { key: 'thaa2', kind: 'letter', arabicText: 'ظ', spokenText: 'ظَاء', mp3Path: '/audio/arabic/letters/thaa2.mp3' },
  ayn: { key: 'ayn', kind: 'letter', arabicText: 'ع', spokenText: 'عَيْن', mp3Path: '/audio/arabic/letters/ayn.mp3' },
  ghayn: { key: 'ghayn', kind: 'letter', arabicText: 'غ', spokenText: 'غَيْن', mp3Path: '/audio/arabic/letters/ghayn.mp3' },
  faa: { key: 'faa', kind: 'letter', arabicText: 'ف', spokenText: 'فَاء', mp3Path: '/audio/arabic/letters/faa.mp3' },
  qaf: { key: 'qaf', kind: 'letter', arabicText: 'ق', spokenText: 'قَاف', mp3Path: '/audio/arabic/letters/qaf.mp3' },
  kaf: { key: 'kaf', kind: 'letter', arabicText: 'ك', spokenText: 'كَاف', mp3Path: '/audio/arabic/letters/kaf.mp3' },
  lam: { key: 'lam', kind: 'letter', arabicText: 'ل', spokenText: 'لَام', mp3Path: '/audio/arabic/letters/lam.mp3' },
  meem: { key: 'meem', kind: 'letter', arabicText: 'م', spokenText: 'مِيم', mp3Path: '/audio/arabic/letters/meem.mp3' },
  noon: { key: 'noon', kind: 'letter', arabicText: 'ن', spokenText: 'نُون', mp3Path: '/audio/arabic/letters/noon.mp3' },
  haa2: { key: 'haa2', kind: 'letter', arabicText: 'هـ', spokenText: 'هَاء', mp3Path: '/audio/arabic/letters/haa2.mp3' },
  waw: { key: 'waw', kind: 'letter', arabicText: 'و', spokenText: 'وَاو', mp3Path: '/audio/arabic/letters/waw.mp3' },
  yaa: { key: 'yaa', kind: 'letter', arabicText: 'ي', spokenText: 'يَاء', mp3Path: '/audio/arabic/letters/yaa.mp3' },
};

export const ARABIC_WORDS_AUDIO_MAP: Record<string, ArabicAudioEntry> = {
  // Alphabet example words (28)
  أسد: { key: 'asad', kind: 'word', arabicText: 'أسد', spokenText: 'أسد', mp3Path: '/audio/arabic/words/asad.mp3' },
  بطة: { key: 'batta', kind: 'word', arabicText: 'بطة', spokenText: 'بطة', mp3Path: '/audio/arabic/words/batta.mp3' },
  تفاحة: { key: 'tuffaha', kind: 'word', arabicText: 'تفاحة', spokenText: 'تفاحة', mp3Path: '/audio/arabic/words/tuffaha.mp3' },
  ثعلب: { key: 'thalab', kind: 'word', arabicText: 'ثعلب', spokenText: 'ثعلب', mp3Path: '/audio/arabic/words/thalab.mp3' },
  جمل: { key: 'jamal', kind: 'word', arabicText: 'جمل', spokenText: 'جمل', mp3Path: '/audio/arabic/words/jamal.mp3' },
  حصان: { key: 'hisan', kind: 'word', arabicText: 'حصان', spokenText: 'حصان', mp3Path: '/audio/arabic/words/hisan.mp3' },
  خيار: { key: 'khiyar', kind: 'word', arabicText: 'خيار', spokenText: 'خيار', mp3Path: '/audio/arabic/words/khiyar.mp3' },
  ديك: { key: 'deek', kind: 'word', arabicText: 'ديك', spokenText: 'ديك', mp3Path: '/audio/arabic/words/deek.mp3' },
  ذرة: { key: 'thura', kind: 'word', arabicText: 'ذرة', spokenText: 'ذرة', mp3Path: '/audio/arabic/words/thura.mp3' },
  ريشة: { key: 'reesha', kind: 'word', arabicText: 'ريشة', spokenText: 'ريشة', mp3Path: '/audio/arabic/words/reesha.mp3' },
  زرافة: { key: 'zarafa', kind: 'word', arabicText: 'زرافة', spokenText: 'زرافة', mp3Path: '/audio/arabic/words/zarafa.mp3' },
  سمكة: { key: 'samaka', kind: 'word', arabicText: 'سمكة', spokenText: 'سمكة', mp3Path: '/audio/arabic/words/samaka.mp3' },
  شمس: { key: 'shams', kind: 'word', arabicText: 'شمس', spokenText: 'شمس', mp3Path: '/audio/arabic/words/shams.mp3' },
  صاروخ: { key: 'sarookh', kind: 'word', arabicText: 'صاروخ', spokenText: 'صاروخ', mp3Path: '/audio/arabic/words/sarookh.mp3' },
  ضفدع: { key: 'difda', kind: 'word', arabicText: 'ضفدع', spokenText: 'ضفدع', mp3Path: '/audio/arabic/words/difda.mp3' },
  طائرة: { key: 'taira', kind: 'word', arabicText: 'طائرة', spokenText: 'طائرة', mp3Path: '/audio/arabic/words/taira.mp3' },
  ظرف: { key: 'tharf', kind: 'word', arabicText: 'ظرف', spokenText: 'ظرف', mp3Path: '/audio/arabic/words/tharf.mp3' },
  عنب: { key: 'inab', kind: 'word', arabicText: 'عنب', spokenText: 'عنب', mp3Path: '/audio/arabic/words/inab.mp3' },
  غيمة: { key: 'ghayma', kind: 'word', arabicText: 'غيمة', spokenText: 'غيمة', mp3Path: '/audio/arabic/words/ghayma.mp3' },
  فيل: { key: 'feel', kind: 'word', arabicText: 'فيل', spokenText: 'فيل', mp3Path: '/audio/arabic/words/feel.mp3' },
  قمر: { key: 'qamar', kind: 'word', arabicText: 'قمر', spokenText: 'قمر', mp3Path: '/audio/arabic/words/qamar.mp3' },
  كتاب: { key: 'kitab', kind: 'word', arabicText: 'كتاب', spokenText: 'كتاب', mp3Path: '/audio/arabic/words/kitab.mp3' },
  ليمون: { key: 'laymoon', kind: 'word', arabicText: 'ليمون', spokenText: 'ليمون', mp3Path: '/audio/arabic/words/laymoon.mp3' },
  موز: { key: 'mawz', kind: 'word', arabicText: 'موز', spokenText: 'موز', mp3Path: '/audio/arabic/words/mawz.mp3' },
  نحلة: { key: 'nahla', kind: 'word', arabicText: 'نحلة', spokenText: 'نحلة', mp3Path: '/audio/arabic/words/nahla.mp3' },
  هدية: { key: 'hadiya', kind: 'word', arabicText: 'هدية', spokenText: 'هدية', mp3Path: '/audio/arabic/words/hadiya.mp3' },
  وردة: { key: 'warda', kind: 'word', arabicText: 'وردة', spokenText: 'وردة', mp3Path: '/audio/arabic/words/warda.mp3' },
  يد: { key: 'yad', kind: 'word', arabicText: 'يد', spokenText: 'يد', mp3Path: '/audio/arabic/words/yad.mp3' },

  // Word-building & Scrambled & Listen-and-Build words (16 additional words)
  قطة: { key: 'qitta', kind: 'word', arabicText: 'قطة', spokenText: 'قطة', mp3Path: '/audio/arabic/words/qitta.mp3' },
  قلم: { key: 'qalam', kind: 'word', arabicText: 'قلم', spokenText: 'قلم', mp3Path: '/audio/arabic/words/qalam.mp3' },
  بيت: { key: 'bayt', kind: 'word', arabicText: 'بيت', spokenText: 'بيت', mp3Path: '/audio/arabic/words/bayt.mp3' },
  باب: { key: 'bab', kind: 'word', arabicText: 'باب', spokenText: 'باب', mp3Path: '/audio/arabic/words/bab.mp3' },
  أب: { key: 'ab', kind: 'word', arabicText: 'أب', spokenText: 'أب', mp3Path: '/audio/arabic/words/ab.mp3' },
  شجرة: { key: 'shajara', kind: 'word', arabicText: 'شجرة', spokenText: 'شجرة', mp3Path: '/audio/arabic/words/shajara.mp3' },
  موزة: { key: 'mawza', kind: 'word', arabicText: 'موزة', spokenText: 'موزة', mp3Path: '/audio/arabic/words/mawza.mp3' },
  عصفور: { key: 'usfoor', kind: 'word', arabicText: 'عصفور', spokenText: 'عصفور', mp3Path: '/audio/arabic/words/usfoor.mp3' },
  سيارة: { key: 'sayyara', kind: 'word', arabicText: 'سيارة', spokenText: 'سيارة', mp3Path: '/audio/arabic/words/sayyara.mp3' },
  فراشة: { key: 'farasha', kind: 'word', arabicText: 'فراشة', spokenText: 'فراشة', mp3Path: '/audio/arabic/words/farasha.mp3' },
  برتقال: { key: 'burtuqal', kind: 'word', arabicText: 'برتقال', spokenText: 'برتقال', mp3Path: '/audio/arabic/words/burtuqal.mp3' },
  مدرسة: { key: 'madrasa', kind: 'word', arabicText: 'مدرسة', spokenText: 'مدرسة', mp3Path: '/audio/arabic/words/madrasa.mp3' },
  نجم: { key: 'najm', kind: 'word', arabicText: 'نجم', spokenText: 'نجم', mp3Path: '/audio/arabic/words/najm.mp3' },
  كرة: { key: 'kura', kind: 'word', arabicText: 'كرة', spokenText: 'كرة', mp3Path: '/audio/arabic/words/kura.mp3' },
  حليب: { key: 'haleeb', kind: 'word', arabicText: 'حليب', spokenText: 'حليب', mp3Path: '/audio/arabic/words/haleeb.mp3' },
  خبز: { key: 'khubz', kind: 'word', arabicText: 'خبز', spokenText: 'خبز', mp3Path: '/audio/arabic/words/khubz.mp3' },
};

function stripTashkeel(text: string): string {
  return text.replace(/[\u064B-\u065F\u0670]/g, '').trim();
}

const LETTER_LOOKUP_INDEX: Record<string, ArabicAudioEntry> = (() => {
  const index: Record<string, ArabicAudioEntry> = {};
  for (const entry of Object.values(ARABIC_LETTERS_AUDIO_MAP)) {
    index[entry.key] = entry;
    index[entry.arabicText] = entry;
    index[entry.spokenText] = entry;
    index[stripTashkeel(entry.spokenText)] = entry;
  }
  // Common alternate bare forms
  index['ا'] = ARABIC_LETTERS_AUDIO_MAP.alif;
  index['ه'] = ARABIC_LETTERS_AUDIO_MAP.haa2;
  return index;
})();

export function resolveArabicAudioEntry(text: string): ArabicAudioEntry | null {
  const trimmed = text.trim();
  if (!trimmed) return null;
  const stripped = stripTashkeel(trimmed);

  return (
    LETTER_LOOKUP_INDEX[trimmed] ||
    LETTER_LOOKUP_INDEX[stripped] ||
    ARABIC_WORDS_AUDIO_MAP[trimmed] ||
    ARABIC_WORDS_AUDIO_MAP[stripped] ||
    null
  );
}
