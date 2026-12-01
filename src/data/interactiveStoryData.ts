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
