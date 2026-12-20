export type StorySceneMood = 'intro' | 'happy' | 'sad' | 'worried' | 'tired';

export interface StoryChoiceOption {
  id: string;
  label: string;
  emoji: string;
}

export interface InteractiveStoryScene {
  id: string;
  sceneNumber: number;
  kind: 'video' | 'story';
  mood: StorySceneMood;
  badgeLabel: string;
  title: string;
  durationSeconds: number;
  narrationText: string;
  videoCaptions: string[];
  questionPrompt: string;
  choices: [StoryChoiceOption, StoryChoiceOption, StoryChoiceOption];
  correctChoiceId: string;
  starsReward: number;
  encouragementMessage: string;
  accentColor: string;
  softBg: string;
  borderColor: string;
}

export const EMOTIONS_CITY_STORY = {
  id: 'emotions-city',
  title: 'رحلة رفيق إلى مدينة المشاعر',
  subtitle: 'قصة تفاعلية هادئة لتعلم المشاعر خطوة بخطوة',
  badgeTitle: 'وسام صديق المشاعر',
  completionStarsReward: 20,
  scenes: [
    {
      id: 'scene-1-intro',
      sceneNumber: 1,
      kind: 'video',
      mood: 'intro',
      badgeLabel: 'المشهد ١ · فيديو تعريفي',
      title: 'مقدمة رفيق في مدينة المشاعر',
      durationSeconds: 8,
      narrationText:
        'مرحباً يا صديقي! أنا رفيق. اليوم سننطلق في رحلة هادئة إلى مدينة المشاعر لنتعرف معاً على مشاعرنا الجميلة.',
      videoCaptions: [
        'مرحباً يا صديقي! أنا رفيق 🤖',
        'هيا نزور معاً مدينة المشاعر الهادئة 🏙️',
        'سنتعرف على السعادة والحزن والقلق والتعب 🌟',
      ],
      questionPrompt: 'إلى أين ذهب رفيق في بداية قصتنا؟',
      choices: [
        { id: 'emotions-city', label: 'مدينة المشاعر', emoji: '🏙️' },
        { id: 'numbers-island', label: 'جزيرة الأرقام', emoji: '🏝️' },
        { id: 'colors-garden', label: 'حديقة الألوان', emoji: '🎨' },
      ],
      correctChoiceId: 'emotions-city',
      starsReward: 5,
      encouragementMessage: 'رائع يا بطل! بدأت رحلتنا مع رفيق إلى مدينة المشاعر بنجاح 🌟',
      accentColor: '#4A90E2',
      softBg: '#EFF6FF',
      borderColor: '#BFDBFE',
    },
    {
      id: 'scene-2-happy',
      sceneNumber: 2,
      kind: 'story',
      mood: 'happy',
      badgeLabel: 'المشهد ٢ · السعادة',
      title: 'حديقة السعادة واللعب',
      durationSeconds: 6,
      narrationText:
        'وصل رفيق إلى حديقة خضراء مشرقة، ورأى صديقه يبتسم بفرح وهو يلعب بالكرة الملونة.',
      videoCaptions: [
        'في الحديقة الخضراء الشمس دافئة ☀️',
        'صديق رفيق يبتسم ويلعب بالكرة 😊',
      ],
      questionPrompt: 'ما الشعور الذي ظهر على وجه الصديق عندما ابتسم ولعب؟',
      choices: [
        { id: 'happy', label: 'السعادة', emoji: '😊' },
        { id: 'sad', label: 'الحزن', emoji: '😢' },
        { id: 'tired', label: 'التعب', emoji: '😴' },
      ],
      correctChoiceId: 'happy',
      starsReward: 5,
      encouragementMessage: 'أحسنت! الابتسامة الجميلة واللعب يعبران عن شعور السعادة 😊',
      accentColor: '#4CAF50',
      softBg: '#F0FDF4',
      borderColor: '#BBF7D0',
    },
    {
      id: 'scene-3-sad',
      sceneNumber: 3,
      kind: 'story',
      mood: 'sad',
      badgeLabel: 'المشهد ٣ · الحزن',
      title: 'ساحة المطر الهادئة',
      durationSeconds: 6,
      narrationText:
        'تابع رفيق السير فرأى طفلاً يجلس بهدوء وتنزل دمعة صغيرة لأنه أضاع لعبته المفضلة.',
      videoCaptions: [
        'أضاع الطفل لعبته الصغيرة فجلس بهدوء 🌧️',
        'جلس رفيق بجانبه ليواسيه بلطف 💙',
      ],
      questionPrompt: 'بماذا يشعر الطفل عندما يفقد لعبته المفضلة؟',
      choices: [
        { id: 'happy', label: 'السعادة', emoji: '😊' },
        { id: 'sad', label: 'الحزن', emoji: '😢' },
        { id: 'worried', label: 'القلق', emoji: '😟' },
      ],
      correctChoiceId: 'sad',
      starsReward: 5,
      encouragementMessage: 'ممتاز! الحزن شعور طبيعي عندما نفقد شيئاً نحبه، واللطف يريحنا 💙',
      accentColor: '#3B82F6',
      softBg: '#EFF6FF',
      borderColor: '#93C5FD',
    },
    {
      id: 'scene-4-worried',
      sceneNumber: 4,
      kind: 'story',
      mood: 'worried',
      badgeLabel: 'المشهد ٤ · القلق',
      title: 'جسر الخطوة الجديدة',
      durationSeconds: 6,
      narrationText:
        'وصل رفيق أمام صف جديد، ووقف صديق يشعر ببعض القلق لأنه لم يدخل هذا المكان من قبل.',
      videoCaptions: [
        'أمام باب جديد قد نشعر ببعض القلق 😟',
        'نأخذ نفساً عميقاً ونطلب المساعدة بلطف 🌿',
      ],
      questionPrompt: 'ماذا نفعل عندما نشعر بالقلق في مكان جديد؟',
      choices: [
        { id: 'breathe-help', label: 'نأخذ نفساً عميقاً ونطلب المساعدة', emoji: '🌬️' },
        { id: 'run-away', label: 'نركض بسرعة دون كلام', emoji: '🏃' },
        { id: 'loud-noise', label: 'نصدر أصواتاً عالية جداً', emoji: '📢' },
      ],
      correctChoiceId: 'breathe-help',
      starsReward: 5,
      encouragementMessage: 'رائع جداً! التنفس العميق والهدوء يجعلان القلق يهدأ بسرعة 🌿',
      accentColor: '#F59E0B',
      softBg: '#FFFBEB',
      borderColor: '#FDE68A',
    },
    {
      id: 'scene-5-tired',
      sceneNumber: 5,
      kind: 'story',
      mood: 'tired',
      badgeLabel: 'المشهد ٥ · التعب',
      title: 'بيت الراحة المسائي',
      durationSeconds: 6,
      narrationText:
        'في نهاية الرحلة اللطيفة، تثاءب صديق رفيق وأغمض عينيه بهدوء لأنه لعب كثيراً وشعر بالتعب.',
      videoCaptions: [
        'انتهى اليوم الجميل وظهرت النجوم في السماء 🌙',
        'حان وقت الراحة الهادئة والنوم المريح 😴',
      ],
      questionPrompt: 'ما الذي يحتاج إليه صديقنا عندما يشعر بالتعب؟',
      choices: [
        { id: 'rest-sleep', label: 'الراحة الهادئة والنوم', emoji: '😴' },
        { id: 'fast-jump', label: 'القفز السريع والركض', emoji: '🤸' },
        { id: 'loud-game', label: 'اللعب بأصوات صاخبة', emoji: '🥁' },
      ],
      correctChoiceId: 'rest-sleep',
      starsReward: 5,
      encouragementMessage: 'أبدعت يا صديق المشاعر! الراحة والنوم يعيدان لجسمنا النشاط 🌙',
      accentColor: '#6366F1',
      softBg: '#EEF2FF',
      borderColor: '#C7D2FE',
    },
  ] as InteractiveStoryScene[],
};

export type ShapeKeyId = 'circle' | 'square' | 'triangle' | 'rectangle';

export interface ShapesIslandChoice {
  id: ShapeKeyId;
  label: string;
}

export interface ShapesIslandScene {
  id: string;
  sceneNumber: number;
  kind: 'intro' | 'shape-challenge';
  targetShape: ShapeKeyId | null;
  badgeLabel: string;
  title: string;
  narrationText: string;
  ctaLabel?: string;
  questionPrompt?: string;
  choices?: [ShapesIslandChoice, ShapesIslandChoice, ShapesIslandChoice];
  starsReward: number;
  encouragementMessage: string;
  accentColor: string;
  softBg: string;
  borderColor: string;
}

export const SHAPES_ISLAND_STORY = {
  id: 'shapes-island' as const,
  title: 'مغامرة رفيق في جزيرة الأشكال',
  subtitle: 'مغامرة تعليمية هادئة لفتح البوابة السحرية والتعرف على الأشكال',
  badgeTitle: 'وسام مستكشف جزيرة الأشكال',
  completionStarsReward: 20,
  shapeKeys: [
    { id: 'circle' as ShapeKeyId, label: 'دائرة', color: '#4A90E2' },
    { id: 'square' as ShapeKeyId, label: 'مربع', color: '#4CAF50' },
    { id: 'triangle' as ShapeKeyId, label: 'مثلث', color: '#F59E0B' },
    { id: 'rectangle' as ShapeKeyId, label: 'مستطيل', color: '#7C69EF' },
  ],
  scenes: [
    {
      id: 'shapes-s1-gate',
      sceneNumber: 1,
      kind: 'intro',
      targetShape: null,
      badgeLabel: 'المشهد ١ · البوابة السحرية',
      title: 'الوصول إلى جزيرة الأشكال السحرية',
      narrationText:
        'مرحباً يا صديقي! لقد وصلت إلى جزيرة الأشكال. لكن البوابة السحرية مغلقة. لنفتحها معاً من خلال التعرف على الأشكال.',
      ctaLabel: 'ابدأ المغامرة',
      starsReward: 0,
      encouragementMessage: 'هيا ننطلق مع رفيق لاكتشاف الأشكال الأربعة!',
      accentColor: '#4A90E2',
      softBg: '#EFF6FF',
      borderColor: '#BFDBFE',
    },
    {
      id: 'shapes-s2-circle',
      sceneNumber: 2,
      kind: 'shape-challenge',
      targetShape: 'circle',
      badgeLabel: 'المشهد ٢ · الدائرة',
      title: 'الكرة الكبيرة المضيئة',
      narrationText:
        'انظر إلى هذه الكرة الكبيرة أمامنا! شكلها مستدير وناعم وليس لها أي زوايا. هذا هو شكل الدائرة. اختر الدائرة لتضيء المفتاح الأول!',
      questionPrompt: 'أي شكل يمثل الكرة الكبيرة المضيئة؟',
      choices: [
        { id: 'circle', label: 'دائرة' },
        { id: 'square', label: 'مربع' },
        { id: 'triangle', label: 'مثلث' },
      ],
      starsReward: 5,
      encouragementMessage: 'أحسنت يا بطل! الكرة المستديرة تشبه الدائرة الناعمة بلا زوايا ✨',
      accentColor: '#4A90E2',
      softBg: '#EFF6FF',
      borderColor: '#93C5FD',
    },
    {
      id: 'shapes-s3-square',
      sceneNumber: 3,
      kind: 'shape-challenge',
      targetShape: 'square',
      badgeLabel: 'المشهد ٣ · المربع',
      title: 'الصندوق السحري المتساوي',
      narrationText:
        'انظر إلى هذا الصندوق الجميل! له أربعة أضلاع متساوية تماماً وأربع زوايا. هذا هو شكل المربع. اختر المربع لتضيء المفتاح الثاني!',
      questionPrompt: 'أي شكل له أربعة أضلاع متساوية تماماً؟',
      choices: [
        { id: 'square', label: 'مربع' },
        { id: 'circle', label: 'دائرة' },
        { id: 'rectangle', label: 'مستطيل' },
      ],
      starsReward: 5,
      encouragementMessage: 'رائع جداً! المربع له أربعة أضلاع متساوية تماماً 🌟',
      accentColor: '#4CAF50',
      softBg: '#F0FDF4',
      borderColor: '#86EFAC',
    },
    {
      id: 'shapes-s4-triangle',
      sceneNumber: 4,
      kind: 'shape-challenge',
      targetShape: 'triangle',
      badgeLabel: 'المشهد ٤ · المثلث',
      title: 'الخيمة الهرمية المضيئة',
      narrationText:
        'انظر إلى هذه الخيمة العالية! لها ثلاثة أضلاع وثلاث زوايا فقط. هذا هو شكل المثلث. اختر المثلث لتضيء المفتاح الثالث!',
      questionPrompt: 'أي شكل له ثلاثة أضلاع وثلاث زوايا؟',
      choices: [
        { id: 'triangle', label: 'مثلث' },
        { id: 'square', label: 'مربع' },
        { id: 'circle', label: 'دائرة' },
      ],
      starsReward: 5,
      encouragementMessage: 'ممتاز يا مستكشف الأشكال! المثلث له ثلاثة أضلاع وثلاث زوايا 🔺✨',
      accentColor: '#F59E0B',
      softBg: '#FFFBEB',
      borderColor: '#FDE68A',
    },
    {
      id: 'shapes-s5-rectangle',
      sceneNumber: 5,
      kind: 'shape-challenge',
      targetShape: 'rectangle',
      badgeLabel: 'المشهد ٥ · المستطيل',
      title: 'اللوح السحري للبوابة',
      narrationText:
        'اقتربنا من فتح البوابة! انظر إلى هذا اللوح الطويل؛ له ضلعان طويلان وضلعان قصيران. هذا هو شكل المستطيل. اختر المستطيل لنفتح البوابة!',
      questionPrompt: 'أي شكل له ضلعان طويلان وضلعان قصيران؟',
      choices: [
        { id: 'rectangle', label: 'مستطيل' },
        { id: 'triangle', label: 'مثلث' },
        { id: 'square', label: 'مربع' },
      ],
      starsReward: 5,
      encouragementMessage: 'أبدعت يا صديقي! المستطيل له ضلعان طويلان وضلعان قصيران، وقد فتحت البوابة! 💫',
      accentColor: '#7C69EF',
      softBg: '#F5F3FF',
      borderColor: '#DDD6FE',
    },
  ] as ShapesIslandScene[],
};

export type LibraryStoryId = 'color-kingdom' | 'number-treasure';

export type RafiqStoryPose = 'welcome' | 'teaching' | 'thinking' | 'pointing' | 'celebrating';

export type StorySceneVisualType =
  | 'kingdom-empty'
  | 'red-apple'
  | 'yellow-sun'
  | 'green-tree'
  | 'blue-sky'
  | 'kingdom-colorful'
  | 'treasure-map'
  | 'one-apple'
  | 'two-teddies'
  | 'three-stars'
  | 'five-balloons'
  | 'treasure-chest';

export interface LibraryStoryChoice {
  id: string;
  label: string;
  emoji?: string;
  colorHex?: string;
  visualKind: 'apple' | 'color-swatch' | 'number';
  countValue?: number;
}

export interface LibraryStoryScene {
  id: string;
  sceneNumber: number;
  kind: 'intro' | 'challenge' | 'final';
  title: string;
  badgeLabel: string;
  narrationText: string;
  rafiqPose: RafiqStoryPose;
  visualType: StorySceneVisualType;
  /** Optional MP4 URL for future AI-generated videos; placeholder SVG illustrations render when absent */
  videoUrl?: string;
  durationSeconds: number;
  ctaLabel?: string;
  questionPrompt?: string;
  choices?: [LibraryStoryChoice, LibraryStoryChoice, LibraryStoryChoice];
  correctChoiceId?: string;
  starsReward: number;
  encouragementMessage: string;
  accentColor: string;
  softBg: string;
  borderColor: string;
}

export interface LibraryStoryDefinition {
  id: LibraryStoryId;
  title: string;
  subtitle: string;
  cardEmoji: string;
  awardTitle: string;
  badgeId: 'colors-hero' | 'numbers-hero';
  /** Optional local MP4 path served from /public/videos/ (falls back silently if missing) */
  defaultVideoPath?: string;
  accentColor: string;
  cardBg: string;
  cardBorder: string;
  scenes: LibraryStoryScene[];
}

export const COLOR_KINGDOM_STORY: LibraryStoryDefinition = {
  id: 'color-kingdom',
  title: 'رفيق ومملكة الألوان',
  subtitle: 'ساعد رفيق في إعادة الألوان المفقودة إلى المملكة السحرية',
  cardEmoji: '🎨',
  awardTitle: 'وسام بطل الألوان',
  badgeId: 'colors-hero',
  defaultVideoPath: '/videos/color-kingdom.mp4',
  accentColor: '#E5534B',
  cardBg: '#FEF2F2',
  cardBorder: '#FECACA',
  scenes: [
    {
      id: 'ck-s1-arrival',
      sceneNumber: 1,
      kind: 'intro',
      title: 'الوصول إلى مملكة الألوان',
      badgeLabel: 'المشهد ١ · البداية',
      narrationText:
        'مرحباً يا صديقي! لقد اختفت الألوان من المملكة. هل تساعدني في إعادتها؟',
      rafiqPose: 'welcome',
      visualType: 'kingdom-empty',
      durationSeconds: 7,
      ctaLabel: 'ابدأ المغامرة',
      starsReward: 0,
      encouragementMessage: 'هيا ننطلق مع رفيق لإعادة الألوان الجميلة!',
      accentColor: '#4A90E2',
      softBg: '#EFF6FF',
      borderColor: '#BFDBFE',
    },
    {
      id: 'ck-s2-red-apple',
      sceneNumber: 2,
      kind: 'challenge',
      title: 'التفاحة الحمراء',
      badgeLabel: 'المشهد ٢ · اللون الأحمر',
      narrationText: 'انظر! ظهرت تفاحة في البستان. هيا نعيد إليها لونها الأحمر المشرق!',
      rafiqPose: 'pointing',
      visualType: 'red-apple',
      durationSeconds: 6,
      questionPrompt: 'أين التفاحة الحمراء؟',
      choices: [
        { id: 'red', label: 'التفاحة الحمراء', colorHex: '#E5534B', visualKind: 'apple' },
        { id: 'blue', label: 'التفاحة الزرقاء', colorHex: '#4A90E2', visualKind: 'apple' },
        { id: 'yellow', label: 'التفاحة الصفراء', colorHex: '#F5B800', visualKind: 'apple' },
      ],
      correctChoiceId: 'red',
      starsReward: 5,
      encouragementMessage: 'أحسنت يا بطل! أعدت اللون الأحمر إلى التفاحة اللذيذة 🍎',
      accentColor: '#E5534B',
      softBg: '#FEF2F2',
      borderColor: '#FECACA',
    },
    {
      id: 'ck-s3-yellow-sun',
      sceneNumber: 3,
      kind: 'challenge',
      title: 'الشمس الصفراء',
      badgeLabel: 'المشهد ٣ · اللون الأصفر',
      narrationText: 'رفيق يبحث في السماء عن الشمس الدافئة ليضيء المملكة بلونها الذهبي.',
      rafiqPose: 'thinking',
      visualType: 'yellow-sun',
      durationSeconds: 6,
      questionPrompt: 'اختر اللون الأصفر',
      choices: [
        { id: 'red', label: 'أحمر', colorHex: '#E5534B', visualKind: 'color-swatch' },
        { id: 'yellow', label: 'أصفر', colorHex: '#F5B800', visualKind: 'color-swatch' },
        { id: 'blue', label: 'أزرق', colorHex: '#4A90E2', visualKind: 'color-swatch' },
      ],
      correctChoiceId: 'yellow',
      starsReward: 5,
      encouragementMessage: 'رائع جداً! أشرقت الشمس باللون الأصفر الدافئ ☀️',
      accentColor: '#F59E0B',
      softBg: '#FEFCE8',
      borderColor: '#FDE68A',
    },
    {
      id: 'ck-s4-green-tree',
      sceneNumber: 4,
      kind: 'challenge',
      title: 'الشجرة الخضراء',
      badgeLabel: 'المشهد ٤ · اللون الأخضر',
      narrationText: 'وجد رفيق شجرة جميلة في الحديقة! لنكتشف لون أوراقها المريح للعين.',
      rafiqPose: 'teaching',
      visualType: 'green-tree',
      durationSeconds: 6,
      questionPrompt: 'ما لون الشجرة؟',
      choices: [
        { id: 'yellow', label: 'أصفر', colorHex: '#F5B800', visualKind: 'color-swatch' },
        { id: 'green', label: 'أخضر', colorHex: '#4CAF50', visualKind: 'color-swatch' },
        { id: 'red', label: 'أحمر', colorHex: '#E5534B', visualKind: 'color-swatch' },
      ],
      correctChoiceId: 'green',
      starsReward: 5,
      encouragementMessage: 'ممتاز! لون الشجرة أخضر جميل مثل الطبيعة الهادئة 🌳',
      accentColor: '#4CAF50',
      softBg: '#F0FDF4',
      borderColor: '#BBF7D0',
    },
    {
      id: 'ck-s5-blue-sky',
      sceneNumber: 5,
      kind: 'challenge',
      title: 'السماء الزرقاء',
      badgeLabel: 'المشهد ٥ · اللون الأزرق',
      narrationText: 'بقي لون واحد فقط لتعود المملكة زاهية! لنختار لون السماء الصافية.',
      rafiqPose: 'pointing',
      visualType: 'blue-sky',
      durationSeconds: 6,
      questionPrompt: 'اختر اللون الأزرق',
      choices: [
        { id: 'green', label: 'أخضر', colorHex: '#4CAF50', visualKind: 'color-swatch' },
        { id: 'yellow', label: 'أصفر', colorHex: '#F5B800', visualKind: 'color-swatch' },
        { id: 'blue', label: 'أزرق', colorHex: '#4A90E2', visualKind: 'color-swatch' },
      ],
      correctChoiceId: 'blue',
      starsReward: 5,
      encouragementMessage: 'أبدعت! تلوّنت السماء باللون الأزرق الصافي 💙',
      accentColor: '#4A90E2',
      softBg: '#EFF6FF',
      borderColor: '#BFDBFE',
    },
    {
      id: 'ck-s6-celebration',
      sceneNumber: 6,
      kind: 'final',
      title: 'عودة الألوان إلى المملكة',
      badgeLabel: 'المشهد ٦ · النهاية السعيدة',
      narrationText: 'أحسنت يا بطل! لقد أعدنا الألوان إلى المملكة!',
      rafiqPose: 'celebrating',
      visualType: 'kingdom-colorful',
      durationSeconds: 7,
      starsReward: 0,
      encouragementMessage: 'مبارك! حصلت على وسام بطل الألوان 🏅',
      accentColor: '#4CAF50',
      softBg: '#F0FDF4',
      borderColor: '#86EFAC',
    },
  ],
};

export const NUMBER_TREASURE_STORY: LibraryStoryDefinition = {
  id: 'number-treasure',
  title: 'رفيق وكنز الأرقام',
  subtitle: 'حل تحديات العد مع رفيق لفتح صندوق الكنز السحري',
  cardEmoji: '🗺️',
  awardTitle: 'وسام بطل الأرقام',
  badgeId: 'numbers-hero',
  defaultVideoPath: '/videos/number-treasure.mp4',
  accentColor: '#4A90E2',
  cardBg: '#EFF6FF',
  cardBorder: '#BFDBFE',
  scenes: [
    {
      id: 'nt-s1-map',
      sceneNumber: 1,
      kind: 'intro',
      title: 'خريطة الكنز السحرية',
      badgeLabel: 'المشهد ١ · البداية',
      narrationText: 'مرحباً يا صديقي! وجدت خريطة كنز. هيا نبحث عنه معاً!',
      rafiqPose: 'welcome',
      visualType: 'treasure-map',
      durationSeconds: 7,
      ctaLabel: 'ابدأ المغامرة',
      starsReward: 0,
      encouragementMessage: 'هيا نتبع الخريطة خطوة بخطوة مع رفيق!',
      accentColor: '#4A90E2',
      softBg: '#EFF6FF',
      borderColor: '#BFDBFE',
    },
    {
      id: 'nt-s2-one-apple',
      sceneNumber: 2,
      kind: 'challenge',
      title: 'المحطة الأولى: التفاحة',
      badgeLabel: 'المشهد ٢ · الرقم ١',
      narrationText: 'توقفنا عند المحطة الأولى على الخريطة، وظهرت تفاحة حمراء واحدة.',
      rafiqPose: 'pointing',
      visualType: 'one-apple',
      durationSeconds: 6,
      questionPrompt: 'كم تفاحة ترى؟',
      choices: [
        { id: '1', label: '١', emoji: '🍎', visualKind: 'number', countValue: 1 },
        { id: '2', label: '٢', emoji: '🍎', visualKind: 'number', countValue: 2 },
        { id: '3', label: '٣', emoji: '🍎', visualKind: 'number', countValue: 3 },
      ],
      correctChoiceId: '1',
      starsReward: 5,
      encouragementMessage: 'ممتاز يا بطل! توجد تفاحة واحدة فقط (١) 🍎',
      accentColor: '#E5534B',
      softBg: '#FEF2F2',
      borderColor: '#FECACA',
    },
    {
      id: 'nt-s3-two-teddies',
      sceneNumber: 3,
      kind: 'challenge',
      title: 'المحطة الثانية: الدباديب اللطيفة',
      badgeLabel: 'المشهد ٣ · الرقم ٢',
      narrationText: 'في المحطة الثانية، وجد رفيق ألعاب دباديب ناعمة تنتظرنا لنعدها معاً.',
      rafiqPose: 'teaching',
      visualType: 'two-teddies',
      durationSeconds: 6,
      questionPrompt: 'كم لعبة ترى؟',
      choices: [
        { id: '1', label: '١', emoji: '🧸', visualKind: 'number', countValue: 1 },
        { id: '2', label: '٢', emoji: '🧸', visualKind: 'number', countValue: 2 },
        { id: '3', label: '٣', emoji: '🧸', visualKind: 'number', countValue: 3 },
      ],
      correctChoiceId: '2',
      starsReward: 5,
      encouragementMessage: 'رائع! هناك لعبتان اثنتان (٢) 🧸🧸',
      accentColor: '#D97706',
      softBg: '#FFFBEB',
      borderColor: '#FDE68A',
    },
    {
      id: 'nt-s4-three-stars',
      sceneNumber: 4,
      kind: 'challenge',
      title: 'المحطة الثالثة: النجوم المضيئة',
      badgeLabel: 'المشهد ٤ · الرقم ٣',
      narrationText: 'اقتربنا من الكنز! انظر إلى النجوم المضيئة فوق الصخرة السحرية.',
      rafiqPose: 'thinking',
      visualType: 'three-stars',
      durationSeconds: 6,
      questionPrompt: 'كم نجمة ترى؟',
      choices: [
        { id: '2', label: '٢', emoji: '⭐', visualKind: 'number', countValue: 2 },
        { id: '3', label: '٣', emoji: '⭐', visualKind: 'number', countValue: 3 },
        { id: '4', label: '٤', emoji: '⭐', visualKind: 'number', countValue: 4 },
      ],
      correctChoiceId: '3',
      starsReward: 5,
      encouragementMessage: 'أحسنت! لدينا ثلاث نجوم مضيئة (٣) ⭐⭐⭐',
      accentColor: '#F59E0B',
      softBg: '#FEFCE8',
      borderColor: '#FDE047',
    },
    {
      id: 'nt-s5-five-balloons',
      sceneNumber: 5,
      kind: 'challenge',
      title: 'المحطة الرابعة: البالونات الملونة',
      badgeLabel: 'المشهد ٥ · الرقم ٥',
      narrationText: 'هذه آخر خطوة قبل فتح صندوق الكنز! لنعد هذه البالونات الجميلة بهدوء.',
      rafiqPose: 'pointing',
      visualType: 'five-balloons',
      durationSeconds: 6,
      questionPrompt: 'كم بالونة ترى؟',
      choices: [
        { id: '3', label: '٣', emoji: '🎈', visualKind: 'number', countValue: 3 },
        { id: '4', label: '٤', emoji: '🎈', visualKind: 'number', countValue: 4 },
        { id: '5', label: '٥', emoji: '🎈', visualKind: 'number', countValue: 5 },
      ],
      correctChoiceId: '5',
      starsReward: 5,
      encouragementMessage: 'مذهل يا بطل الأرقام! يوجد خمس بالونات (٥) 🎈',
      accentColor: '#4CAF50',
      softBg: '#F0FDF4',
      borderColor: '#BBF7D0',
    },
    {
      id: 'nt-s6-treasure',
      sceneNumber: 6,
      kind: 'final',
      title: 'صندوق الكنز السحري',
      badgeLabel: 'المشهد ٦ · النهاية السعيدة',
      narrationText: 'رائع! لقد نجحنا في العثور على الكنز!',
      rafiqPose: 'celebrating',
      visualType: 'treasure-chest',
      durationSeconds: 7,
      starsReward: 0,
      encouragementMessage: 'مبارك! حصلت على وسام بطل الأرقام 🏅',
      accentColor: '#FFC107',
      softBg: '#FEFCE8',
      borderColor: '#FDE047',
    },
  ],
};

export const INTERACTIVE_LIBRARY_STORIES: LibraryStoryDefinition[] = [
  COLOR_KINGDOM_STORY,
  NUMBER_TREASURE_STORY,
];

