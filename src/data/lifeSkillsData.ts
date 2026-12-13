import { LifeSkillId } from '../types/rafiq';
import { RafiqPose } from '../components/RafiqMascotPose';

export type LifeSkillVisualKey =
  | 'bag-books'
  | 'bag-pencilcase'
  | 'bag-lunch'
  | 'bag-zip'
  | 'sandwich-wash'
  | 'sandwich-bread1'
  | 'sandwich-fill'
  | 'sandwich-bread2'
  | 'shoe-foot'
  | 'shoe-cross'
  | 'shoe-loops'
  | 'shoe-tie';

export interface LifeSkillStep {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  narrationText: string;
  visualKey: LifeSkillVisualKey;
  rafiqPose: RafiqPose;
  calmTip: string;
}

export interface LifeSkillActivityCard {
  id: string;
  correctOrder: number;
  title: string;
  shortLabel: string;
  visualKey: LifeSkillVisualKey;
}

export interface LifeSkillModule {
  id: LifeSkillId;
  numberLabel: string;
  title: string;
  subtitle: string;
  emoji: string;
  badgeTitle: string;
  starsReward: number;
  accentColor: string;
  softBg: string;
  borderColor: string;
  videoPlaceholderTitle: string;
  videoPlaceholderNotes: string;
  /** Optional static MP4 path (e.g. '/videos/school-bag.mp4') once video files are added */
  defaultVideoPath?: string;
  steps: LifeSkillStep[];
  activityTitle: string;
  activityInstruction: string;
  activitySuccessMessage: string;
  activityCards: LifeSkillActivityCard[];
  initialShuffledOrder: string[];
}

export const LIFE_SKILL_MODULES: LifeSkillModule[] = [
  {
    id: 'school-bag',
    numberLabel: 'المهارة ١',
    title: 'تجهيز الحقيبة المدرسية',
    subtitle: 'نرتب الكتب والمقلمة والطعام في الحقيبة خطوة بخطوة قبل المدرسة',
    emoji: '🎒',
    badgeTitle: 'وسام تجهيز الحقيبة',
    starsReward: 10,
    accentColor: '#4A90E2',
    softBg: '#EFF6FF',
    borderColor: '#BFDBFE',
    videoPlaceholderTitle: 'فيديو رفيق التعليمي: تجهيز الحقيبة المدرسية',
    videoPlaceholderNotes:
      'رسوم كرتونية ثلاثية الأبعاد هادئة · حركات بطيئة وواضحة · خلفية مريحة · شرح صوتي عربي بسيط',
    steps: [
      {
        id: 'bag-step-1',
        stepNumber: 1,
        title: 'نضع الكتب والدفاتر أولاً',
        description: 'نفتح الحقيبة بهدوء ونضع الكتب الكبيرة والدفاتر في الجيب الخلفي الواسع.',
        narrationText:
          'مرحباً يا صديقي! الخطوة الأولى لتجهيز الحقيبة هي وضع الكتب والدفاتر الكبيرة في مكانها الواسع بهدوء.',
        visualKey: 'bag-books',
        rafiqPose: 'teaching',
        calmTip: 'الكتب الكبيرة في الخلف تحافظ على توازن الحقيبة.',
      },
      {
        id: 'bag-step-2',
        stepNumber: 2,
        title: 'نرتب المقلمة والأقلام',
        description: 'نتأكد من وجود الأقلام والممحاة داخل المقلمة ثم نضعها أمام الكتب.',
        narrationText:
          'الخطوة الثانية: نضع المقلمة المرتبة وبداخلها الأقلام والممحاة في الحقيبة حتى لا تضيع.',
        visualKey: 'bag-pencilcase',
        rafiqPose: 'pointing',
        calmTip: 'إغلاق المقلمة يحمي الأقلام والدفاتر معاً.',
      },
      {
        id: 'bag-step-3',
        stepNumber: 3,
        title: 'نضيف صندوق الطعام والماء',
        description: 'نضع صندوق الطعام المغلق بإحكام وزمزمية الماء في الجيب المخصص.',
        narrationText:
          'الخطوة الثالثة: نضع صندوق الطعام المغلق وزجاجة الماء في الجيب الجانبي بلطف.',
        visualKey: 'bag-lunch',
        rafiqPose: 'teaching',
        calmTip: 'تأكد من إغلاق غطاء الماء جيداً قبل وضعه.',
      },
      {
        id: 'bag-step-4',
        stepNumber: 4,
        title: 'نغلق سحاب الحقيبة بلطف',
        description: 'نغلق السحاب ببطء وهدوء ونتأكد أن الحقيبة أصبحت مرتبة وجاهزة للمدرسة.',
        narrationText:
          'الخطوة الرابعة: نغلق سحاب الحقيبة بهدوء. رائع! أصبحت حقيبتك المدرسية جاهزة تماماً!',
        visualKey: 'bag-zip',
        rafiqPose: 'celebrating',
        calmTip: 'الآن الحقيبة جاهزة بجانب الباب للصباح.',
      },
    ],
    activityTitle: 'نشاط ترتيب خطوات تجهيز الحقيبة',
    activityInstruction: 'رتّب بطاقات تجهيز الحقيبة المدرسية من الخطوة ١ إلى الخطوة ٤:',
    activitySuccessMessage:
      'أحسنت يا بطل! رتبت خطوات تجهيز الحقيبة المدرسية بطريقة منظمة ورائعة!',
    activityCards: [
      {
        id: 'bag-card-1',
        correctOrder: 1,
        title: 'وضع الكتب والدفاتر',
        shortLabel: 'الكتب والدفاتر',
        visualKey: 'bag-books',
      },
      {
        id: 'bag-card-2',
        correctOrder: 2,
        title: 'وضع المقلمة والأقلام',
        shortLabel: 'المقلمة والأقلام',
        visualKey: 'bag-pencilcase',
      },
      {
        id: 'bag-card-3',
        correctOrder: 3,
        title: 'وضع الطعام والماء',
        shortLabel: 'الطعام والماء',
        visualKey: 'bag-lunch',
      },
      {
        id: 'bag-card-4',
        correctOrder: 4,
        title: 'إغلاق سحاب الحقيبة',
        shortLabel: 'إغلاق السحاب',
        visualKey: 'bag-zip',
      },
    ],
    initialShuffledOrder: ['bag-card-3', 'bag-card-1', 'bag-card-4', 'bag-card-2'],
  },
  {
    id: 'sandwich',
    numberLabel: 'المهارة ٢',
    title: 'تحضير سندوتش',
    subtitle: 'نتعلم خطوات آمنة وسهلة لتحضير سندوتش لذيذ ونظيف بأنفسنا',
    emoji: '🥪',
    badgeTitle: 'وسام الشيف الصغير',
    starsReward: 10,
    accentColor: '#4CAF50',
    softBg: '#F0FDF4',
    borderColor: '#BBF7D0',
    videoPlaceholderTitle: 'فيديو رفيق التعليمي: تحضير سندوتش آمن ولذيذ',
    videoPlaceholderNotes:
      'لقطات قريبة واضحة · خطوات آمنة بدون أدوات حادة · وتيرة هادئة · شرح عربي ميسر',
    steps: [
      {
        id: 'sand-step-1',
        stepNumber: 1,
        title: 'نغسل اليدين بالماء والصابون',
        description: 'نغسل أيدينا جيداً بالماء والصابون ثم نجففها بمنشفة نظيفة قبل لمس الطعام.',
        narrationText:
          'أهلاً يا صديقي! قبل أن نحضر السندوتش، نغسل أيدينا بالماء والصابون لتصبح نظيفة جداً.',
        visualKey: 'sandwich-wash',
        rafiqPose: 'welcome',
        calmTip: 'الأيدي النظيفة تحافظ على صحتنا دائماً.',
      },
      {
        id: 'sand-step-2',
        stepNumber: 2,
        title: 'نضع شريحة الخبز الأولى',
        description: 'نضع قطعة خبز طرية فوق طبق نظيف بهدوء وثبات.',
        narrationText:
          'الخطوة الثانية: نضع شريحة الخبز الأولى على الطبق النظيف بهدوء.',
        visualKey: 'sandwich-bread1',
        rafiqPose: 'pointing',
        calmTip: 'الطبق يحافظ على نظافة المكان من حولنا.',
      },
      {
        id: 'sand-step-3',
        stepNumber: 3,
        title: 'نضيف الجبن والخضار بأمان',
        description: 'نضع شريحة الجبن الطرية وشرائح الخيار الجاهزة بملعقة بلاستيكية آمنة.',
        narrationText:
          'الخطوة الثالثة: نضع شريحة الجبن اللذيذة وقطع الخيار الجاهزة فوق الخبز بأمان دون استخدام سكين.',
        visualKey: 'sandwich-fill',
        rafiqPose: 'teaching',
        calmTip: 'نستخدم دائماً مكونات جاهزة وآمنة.',
      },
      {
        id: 'sand-step-4',
        stepNumber: 4,
        title: 'نغلق السندوتش بالشريحة الثانية',
        description: 'نضع شريحة الخبز الثانية برفق فوق الجبن ليصبح السندوتش جاهزاً للأكل.',
        narrationText:
          'الخطوة الرابعة: نضع شريحة الخبز الثانية فوقها برفق. أحسنت! سندوتشك اللذيذ جاهز الآن!',
        visualKey: 'sandwich-bread2',
        rafiqPose: 'celebrating',
        calmTip: 'بالهناء والعافية يا شيف رفيق الصغير!',
      },
    ],
    activityTitle: 'نشاط ترتيب خطوات تحضير السندوتش الآمن',
    activityInstruction: 'رتّب بطاقات تحضير السندوتش من الخطوة ١ إلى الخطوة ٤:',
    activitySuccessMessage:
      'رائع يا شيف! رتبت خطوات تحضير السندوتش الآمن والنظيف بالترتيب الصحيح!',
    activityCards: [
      {
        id: 'sand-card-1',
        correctOrder: 1,
        title: 'غسل اليدين جيداً',
        shortLabel: 'غسل اليدين',
        visualKey: 'sandwich-wash',
      },
      {
        id: 'sand-card-2',
        correctOrder: 2,
        title: 'وضع شريحة الخبز الأولى',
        shortLabel: 'الخبز الأول',
        visualKey: 'sandwich-bread1',
      },
      {
        id: 'sand-card-3',
        correctOrder: 3,
        title: 'وضع الجبن والخيار',
        shortLabel: 'الجبن والخيار',
        visualKey: 'sandwich-fill',
      },
      {
        id: 'sand-card-4',
        correctOrder: 4,
        title: 'إغلاق السندوتش بالخبز',
        shortLabel: 'إغلاق السندوتش',
        visualKey: 'sandwich-bread2',
      },
    ],
    initialShuffledOrder: ['sand-card-2', 'sand-card-4', 'sand-card-1', 'sand-card-3'],
  },
  {
    id: 'shoelaces',
    numberLabel: 'المهارة ٣',
    title: 'ربط الحذاء',
    subtitle: 'نتعلم ربط رباط الحذاء ببطء وببساطة عبر خطوات بصرية واضحة',
    emoji: '👟',
    badgeTitle: 'وسام بطل ربط الحذاء',
    starsReward: 10,
    accentColor: '#F59E0B',
    softBg: '#FFFBEB',
    borderColor: '#FDE68A',
    videoPlaceholderTitle: 'فيديو رفيق التعليمي: ربط الحذاء خطوة بخطوة',
    videoPlaceholderNotes:
      'تركيز قريب على اليدين والرباط · حركة بطيئة ومريحة · بدون مؤثرات مزعجة · إمكانية إعادة كل خطوة',
    steps: [
      {
        id: 'shoe-step-1',
        stepNumber: 1,
        title: 'نرتدي الحذاء ونمسك الطرفين',
        description: 'نضع القدم داخل الحذاء براحة ثم نمسك طرفي الرباط بيدينا ببطء.',
        narrationText:
          'مرحباً يا بطل! الخطوة الأولى هي ارتداء الحذاء بهدوء والإمساك بطرفي الرباط بكلتا اليدين.',
        visualKey: 'shoe-foot',
        rafiqPose: 'welcome',
        calmTip: 'اجلس على كرسي مريح لتكون يدك ثابتة.',
      },
      {
        id: 'shoe-step-2',
        stepNumber: 2,
        title: 'نقاطع الرباطين على شكل X',
        description: 'نمرر أحد الطرفين فوق الآخر على شكل علامة X ثم ندخل طرفاً من الأسفل ونشد بلطف.',
        narrationText:
          'الخطوة الثانية: نقاطع الرباطين معاً على شكل حرف إكس، ثم نمرر طرفاً من الأسفل ونسحبهما برفق.',
        visualKey: 'shoe-cross',
        rafiqPose: 'pointing',
        calmTip: 'الشكل يشبه علامة تقاطع لطيفة وواضحة.',
      },
      {
        id: 'shoe-step-3',
        stepNumber: 3,
        title: 'نصنع أذني أرنب بالرباطين',
        description: 'نطوي كل طرف من الرباط إلى حلقة دائرية لطيفة تشبه أذني الأرنب.',
        narrationText:
          'الخطوة الثالثة: نصنع حلقة من الجهة اليمنى وحلقة من الجهة اليسرى مثل أذني الأرنب.',
        visualKey: 'shoe-loops',
        rafiqPose: 'teaching',
        calmTip: 'أذنا الأرنب تجعلان الربط سهلاً وممتعاً.',
      },
      {
        id: 'shoe-step-4',
        stepNumber: 4,
        title: 'نعقد أذني الأرنب معاً',
        description: 'نقاطع حلقتي الأرنب وندخل إحداهما من الفتحة ثم نشدهما بلطف لتثبيت الرباط.',
        narrationText:
          'الخطوة الرابعة: نعقد أذني الأرنب معاً بلطف، ونشدهما قليلاً. ممتاز! لقد ربطت حذاءك بنفسك!',
        visualKey: 'shoe-tie',
        rafiqPose: 'celebrating',
        calmTip: 'يمكنك تكرار المشاهدة والتدريب بالسرعة التي تريحك.',
      },
    ],
    activityTitle: 'نشاط ترتيب خطوات ربط الحذاء',
    activityInstruction: 'رتّب البطاقات المصورة لربط الحذاء من الخطوة ١ إلى الخطوة ٤:',
    activitySuccessMessage:
      'مدهش يا بطل! رتبت خطوات ربط الحذاء بالترتيب الصحيح بكل هدوء وإتقان!',
    activityCards: [
      {
        id: 'shoe-card-1',
        correctOrder: 1,
        title: 'ارتداء الحذاء ومسك الرباطين',
        shortLabel: 'ارتداء الحذاء',
        visualKey: 'shoe-foot',
      },
      {
        id: 'shoe-card-2',
        correctOrder: 2,
        title: 'تقاطع الرباطين على شكل X',
        shortLabel: 'تقاطع الرباطين',
        visualKey: 'shoe-cross',
      },
      {
        id: 'shoe-card-3',
        correctOrder: 3,
        title: 'عمل أذني أرنب بالرباطين',
        shortLabel: 'أذنا الأرنب',
        visualKey: 'shoe-loops',
      },
      {
        id: 'shoe-card-4',
        correctOrder: 4,
        title: 'ربط أذني الأرنب وتثبيتهما',
        shortLabel: 'تثبيت العقدة',
        visualKey: 'shoe-tie',
      },
    ],
    initialShuffledOrder: ['shoe-card-4', 'shoe-card-2', 'shoe-card-1', 'shoe-card-3'],
  },
];
