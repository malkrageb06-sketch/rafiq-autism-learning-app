import React from 'react';
import {
  Award,
  BookOpen,
  Bot,
  CalendarCheck2,
  CheckCircle2,
  Hash,
  Palette,
  Shapes,
  Smile,
  Star,
  Trophy,
  Users,
} from 'lucide-react';
import { ProgressState, ScreenId, UserAccount } from '../types/rafiq';
import { computeOverallProgress, toArabicDigits } from '../data/learningData';
import { DAILY_ROUTINE_TASKS, computeUserXpAndLevel } from '../data/rafiqExtensionsData';
import { RafiqMascotPose } from '../components/RafiqMascotPose';

interface HomeScreenProps {
  user: UserAccount;
  progress: ProgressState;
  onNavigate: (screen: ScreenId) => void;
}

interface HomeCardConfig {
  id: ScreenId;
  title: string;
  subtitle: string;
  emoji: string;
  icon: React.FC<{ className?: string }>;
  bg: string;
  border: string;
  iconBg: string;
  iconColor: string;
  completed?: boolean;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  user,
  progress,
  onNavigate,
}) => {
  const overallProgress = computeOverallProgress(progress);
  const routineCompletedCount = DAILY_ROUTINE_TASKS.filter((t) => progress.routineTasks[t.id]).length;
  const { currentStage } = computeUserXpAndLevel(progress);

  const learningCards: HomeCardConfig[] = [
    {
      id: 'colors-learn',
      title: 'تعلم الألوان',
      subtitle: 'أحمر · أخضر · أزرق · أصفر',
      emoji: '🎨',
      icon: Palette,
      bg: '#FEF2F2',
      border: '#FECACA',
      iconBg: '#FFFFFF',
      iconColor: '#E5534B',
      completed: progress.completedQuizzes.colors,
    },
    {
      id: 'shapes-learn',
      title: 'تعلم الأشكال',
      subtitle: 'دائرة · مربع · مثلث · مستطيل',
      emoji: '🔺',
      icon: Shapes,
      bg: '#EFF6FF',
      border: '#BFDBFE',
      iconBg: '#FFFFFF',
      iconColor: '#4A90E2',
      completed: progress.completedQuizzes.shapes,
    },
    {
      id: 'numbers-learn',
      title: 'تعلم الأرقام',
      subtitle: 'عدّ الأرقام من ١ إلى ٥',
      emoji: '🔢',
      icon: Hash,
      bg: '#F0FDF4',
      border: '#BBF7D0',
      iconBg: '#FFFFFF',
      iconColor: '#4CAF50',
      completed: progress.completedQuizzes.numbers,
    },
    {
      id: 'emotions-learn',
      title: 'تعلم المشاعر',
      subtitle: 'سعيد · حزين · قلق · متعب',
      emoji: '😊',
      icon: Smile,
      bg: '#FFFBEB',
      border: '#FDE68A',
      iconBg: '#FFFFFF',
      iconColor: '#D97706',
      completed: progress.completedQuizzes.emotions,
    },
    {
      id: 'rewards',
      title: 'المكافآت',
      subtitle: 'الأوسمة ونسبة التقدم',
      emoji: '🎁',
      icon: Award,
      bg: '#F5F3FF',
      border: '#DDD6FE',
      iconBg: '#FFFFFF',
      iconColor: '#7C3AED',
    },
    {
      id: 'rewards',
      title: 'نقاطي',
      subtitle: `${toArabicDigits(progress.stars)} نجمة مكتسبة`,
      emoji: '⭐',
      icon: Star,
      bg: '#FEFCE8',
      border: '#FDE047',
      iconBg: '#FFFFFF',
      iconColor: '#CA8A04',
    },
  ];

  const companionCards: HomeCardConfig[] = [
    {
      id: 'ask-rafiq',
      title: 'اسأل رفيق',
      subtitle: 'صديقك الذكي يجيب عن أسئلتك بلطف',
      emoji: '🤖',
      icon: Bot,
      bg: '#EFF6FF',
      border: '#93C5FD',
      iconBg: '#FFFFFF',
      iconColor: '#1D70B8',
    },
    {
      id: 'daily-routine',
      title: 'جدولي اليومي',
      subtitle: `${toArabicDigits(routineCompletedCount)} من ${toArabicDigits(
        DAILY_ROUTINE_TASKS.length
      )} مهام منجزة اليوم`,
      emoji: '📅',
      icon: CalendarCheck2,
      bg: '#F0FDF4',
      border: '#86EFAC',
      iconBg: '#FFFFFF',
      iconColor: '#16A34A',
      completed: routineCompletedCount === DAILY_ROUTINE_TASKS.length,
    },
    {
      id: 'parent-dashboard',
      title: 'متابعة الطفل',
      subtitle: 'تقارير التقدم والمخطط الأسبوعي للأهل',
      emoji: '👨‍👩‍👦',
      icon: Users,
      bg: '#F8FAFC',
      border: '#CBD5E1',
      iconBg: '#FFFFFF',
      iconColor: '#334155',
    },
    {
      id: 'achievements',
      title: 'الإنجازات',
      subtitle: `${currentStage.badgeLabel} · ${currentStage.title}`,
      emoji: '🏆',
      icon: Trophy,
      bg: '#FEFCE8',
      border: '#FDE047',
      iconBg: '#FFFFFF',
      iconColor: '#D97706',
    },
  ];

  const renderCard = (card: HomeCardConfig, index: number) => {
    const Icon = card.icon;
    return (
      <button
        key={`${card.title}-${index}`}
        type="button"
        onClick={() => onNavigate(card.id)}
        style={{ backgroundColor: card.bg, borderColor: card.border }}
        className="group relative text-right rounded-3xl border-[1.5px] p-6 min-h-[156px] flex flex-col justify-between gap-4 shadow-[0_8px_24px_rgba(30,41,59,0.05)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A90E2]"
      >
        <div className="flex items-start justify-between gap-3 w-full">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm"
            style={{ backgroundColor: card.iconBg, color: card.iconColor }}
          >
            <Icon className="w-8 h-8" />
          </div>

          <div className="flex items-center gap-2">
            {card.completed && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#166534]">
                <CheckCircle2 className="w-5 h-5 text-[#4CAF50]" />
                <span>مكتمل</span>
              </span>
            )}
            <span className="text-2xl" aria-hidden="true">
              {card.emoji}
            </span>
          </div>
        </div>

        <div className="space-y-1">
          <h3 className="text-xl md:text-2xl font-bold text-[#1E293B]">{card.title}</h3>
          <p className="text-sm md:text-base font-medium text-[#475569]">{card.subtitle}</p>
        </div>
      </button>
    );
  };

  return (
    <div className="space-y-7">
      {/* Calm Welcome Banner */}
      <section className="rafiq-card p-6 md:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
        <div className="space-y-2">
          <h2 className="text-[24px] md:text-[28px] font-extrabold text-[#1E293B] leading-snug">
            مرحباً بك في رفيق
          </h2>
          <p className="text-base md:text-lg text-[#64748B] font-medium">
            أهلاً {user.name} · اختر نشاطاً هادئاً لنبدأ التعلم معاً
          </p>
        </div>

        {/* Clean Progress Overview */}
        <div className="flex items-center gap-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl px-5 py-3.5 shrink-0">
          <div className="text-right">
            <div className="text-sm font-semibold text-[#64748B]">نسبة التقدم</div>
            <div className="text-2xl font-extrabold text-[#4A90E2] tabular-nums">
              {toArabicDigits(overallProgress)}٪
            </div>
          </div>
          <div className="w-16 h-16 relative flex items-center justify-center">
            <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64" aria-hidden="true">
              <circle cx="32" cy="32" r="26" fill="none" stroke="#E2E8F0" strokeWidth="6" />
              <circle
                cx="32"
                cy="32"
                r="26"
                fill="none"
                stroke="#4CAF50"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 26}
                strokeDashoffset={2 * Math.PI * 26 * (1 - overallProgress / 100)}
                className="transition-all duration-300"
              />
            </svg>
            <Star className="w-5 h-5 fill-[#FFC107] text-[#D97706] absolute" />
          </div>
        </div>
      </section>

      {/* New Rafiq Smart & Routine Features */}
      <section aria-label="أدوات رفيق والروتين" className="space-y-3">
        <h3 className="text-lg md:text-xl font-extrabold text-[#1E293B] px-1">
          رفيق اليومي والمتابعة
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {companionCards.map((card, index) => renderCard(card, index))}
        </div>
      </section>

      {/* Interactive Stories Section */}
      <section aria-label="القصص التفاعلية" className="space-y-3">
        <h3 className="text-lg md:text-xl font-extrabold text-[#1E293B] px-1">
          📖 القصص التفاعلية
        </h3>
        {(() => {
          const completedCount =
            Number(Boolean(progress.interactiveStories?.colorKingdomCompleted)) +
            Number(Boolean(progress.interactiveStories?.numberTreasureCompleted));

          return (
            <button
              type="button"
              onClick={() => onNavigate('interactive-stories')}
              style={{ backgroundColor: '#EFF6FF', borderColor: '#93C5FD' }}
              className="w-full group relative text-right rounded-3xl border-[1.5px] p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_8px_24px_rgba(30,41,59,0.05)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A90E2]"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-16 h-16 rounded-2xl bg-white border border-[#BFDBFE] flex items-center justify-center shrink-0 shadow-sm overflow-hidden">
                  <RafiqMascotPose pose="welcome" size={58} />
                </div>

                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-xl md:text-2xl font-extrabold text-[#1E293B]">
                      📖 القصص التفاعلية
                    </h4>
                    <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-white border border-[#BFDBFE] text-xs font-extrabold text-[#1D70B8] tabular-nums">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{toArabicDigits(completedCount)} / ٢ قصص مكتملة</span>
                    </span>
                  </div>
                  <p className="text-sm md:text-base font-medium text-[#475569]">
                    مكتبة القصص التعليمية مع رفيق: رفيق ومملكة الألوان · رفيق وكنز الأرقام
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                <span className="px-5 py-2.5 rounded-full bg-[#4A90E2] text-white text-sm md:text-base font-extrabold shadow-sm">
                  افتح مكتبة القصص
                </span>
              </div>
            </button>
          );
        })()}
      </section>

      {/* Daily Living Skills Section */}
      <section aria-label="مهارات الحياة اليومية" className="space-y-3">
        <h3 className="text-lg md:text-xl font-extrabold text-[#1E293B] px-1">
          🌟 مهارات الحياة اليومية
        </h3>
        {(() => {
          const completedSkills = progress.lifeSkills?.completedSkills ?? {};
          const doneCount =
            Number(Boolean(completedSkills['school-bag'])) +
            Number(Boolean(completedSkills.sandwich)) +
            Number(Boolean(completedSkills.shoelaces));

          return (
            <button
              type="button"
              onClick={() => onNavigate('life-skills')}
              style={{ backgroundColor: '#F0FDF4', borderColor: '#86EFAC' }}
              className="w-full group relative text-right rounded-3xl border-[1.5px] p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_8px_24px_rgba(30,41,59,0.05)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4CAF50]"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-16 h-16 rounded-2xl bg-white border border-[#BBF7D0] flex items-center justify-center text-3xl shrink-0 shadow-sm">
                  🌟
                </div>

                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-xl md:text-2xl font-extrabold text-[#1E293B]">
                      🌟 مهارات الحياة اليومية
                    </h4>
                    <span className="text-xs md:text-sm font-extrabold text-[#166534] tabular-nums">
                      · {toArabicDigits(doneCount)} / ٣ مهارات مكتملة
                    </span>
                  </div>
                  <p className="text-sm md:text-base font-medium text-[#475569]">
                    تجهيز الحقيبة المدرسية · تحضير سندوتش · ربط الحذاء (+١٠ نجوم لكل مهارة)
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                <span className="px-5 py-2.5 rounded-full bg-[#4CAF50] text-white text-sm md:text-base font-extrabold shadow-sm">
                  تعلّم المهارات
                </span>
              </div>
            </button>
          );
        })()}
      </section>

      {/* Alphabet Learning Section */}
      <section aria-label="تعلم الحروف العربية والإنجليزية" className="space-y-3">
        <h3 className="text-lg md:text-xl font-extrabold text-[#1E293B] px-1">
          🔤 تعلم الحروف
        </h3>
        {(() => {
          const arDone = progress.alphabet?.arabicCompletedLetters?.length ?? 0;
          const enDone = progress.alphabet?.englishCompletedLetters?.length ?? 0;

          return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => onNavigate('arabic-alphabet')}
                style={{ backgroundColor: '#EFF6FF', borderColor: '#BFDBFE' }}
                className="group relative text-right rounded-3xl border-[1.5px] p-5 flex flex-col justify-between gap-4 shadow-[0_8px_24px_rgba(30,41,59,0.05)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A90E2]"
              >
                <div className="flex items-start justify-between gap-3 w-full">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-14 h-14 rounded-2xl bg-white border border-[#BFDBFE] flex items-center justify-center text-3xl shrink-0 shadow-sm">
                      🔤
                    </div>
                    <div className="space-y-1 min-w-0">
                      <h4 className="text-xl font-extrabold text-[#1E293B]">
                        🔤 تعلم الحروف العربية
                      </h4>
                      <p className="text-sm font-medium text-[#475569]">
                        ٢٨ حرفاً · ٥ مستويات · تتبع بالإصبع وصوت واضح
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs font-extrabold text-[#1D70B8] tabular-nums">
                    تعلمت {toArabicDigits(arDone)} من ٢٨ حرفاً
                  </span>
                  <span className="px-4 py-1.5 rounded-full bg-[#4A90E2] text-white text-sm font-extrabold">
                    ابدأ الحروف
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('english-alphabet')}
                style={{ backgroundColor: '#FFFBEB', borderColor: '#FDE68A' }}
                className="group relative text-right rounded-3xl border-[1.5px] p-5 flex flex-col justify-between gap-4 shadow-[0_8px_24px_rgba(30,41,59,0.05)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
              >
                <div className="flex items-start justify-between gap-3 w-full">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-14 h-14 rounded-2xl bg-white border border-[#FDE68A] flex items-center justify-center text-3xl shrink-0 shadow-sm">
                      🔠
                    </div>
                    <div className="space-y-1 min-w-0">
                      <h4 className="text-xl font-extrabold text-[#1E293B]">
                        🔠 تعلم الحروف الإنجليزية
                      </h4>
                      <p className="text-sm font-medium text-[#475569]">
                        ٢٦ حرفاً (A-Z) · ٦ مستويات · نطق إنجليزي وتدريب
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs font-extrabold text-[#B45309] tabular-nums">
                    تعلمت {toArabicDigits(enDone)} من ٢٦ حرفاً
                  </span>
                  <span className="px-4 py-1.5 rounded-full bg-[#F59E0B] text-white text-sm font-extrabold">
                    ابدأ الحروف
                  </span>
                </div>
              </button>
            </div>
          );
        })()}
      </section>

      {/* Word Building & Scrambled Letters Section */}
      <section aria-label="تكوين الكلمات والكلمات المبعثرة" className="space-y-3">
        <h3 className="text-lg md:text-xl font-extrabold text-[#1E293B] px-1">
          🧩 تكوين الكلمات
        </h3>
        {(() => {
          const wbArabicCount =
            (progress.wordBuilding?.completedArabicWordIds?.length ?? 0) +
            (progress.wordBuilding?.completedScrambledWordIds?.length ?? 0) +
            (progress.wordBuilding?.completedListenWordIds?.length ?? 0);
          const wbEnglishCount = progress.wordBuilding?.completedEnglishWordIds?.length ?? 0;

          return (
            <button
              type="button"
              onClick={() => onNavigate('word-building')}
              style={{ backgroundColor: '#F5F3FF', borderColor: '#DDD6FE' }}
              className="w-full group relative text-right rounded-3xl border-[1.5px] p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_8px_24px_rgba(30,41,59,0.05)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED]"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-16 h-16 rounded-2xl bg-white border border-[#DDD6FE] flex items-center justify-center text-3xl shrink-0 shadow-sm">
                  🧩
                </div>

                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-xl md:text-2xl font-extrabold text-[#1E293B]">
                      🧩 تكوين الكلمات
                    </h4>
                    <span className="text-xs md:text-sm font-extrabold text-[#6D28D9] tabular-nums">
                      · {toArabicDigits(wbArabicCount)} عربية · {toArabicDigits(wbEnglishCount)} إنجليزية
                    </span>
                  </div>
                  <p className="text-sm md:text-base font-medium text-[#475569]">
                    كوّن الكلمة · رتب الحروف · اسمع وكوّن · كلمات إنجليزية (+٥ نجوم لكل كلمة)
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                <span className="px-5 py-2.5 rounded-full bg-[#7C3AED] text-white text-sm md:text-base font-extrabold shadow-sm">
                  ابدأ التكوين
                </span>
              </div>
            </button>
          );
        })()}
      </section>

      {/* Existing Colorful Learning Cards Grid */}
      <section aria-label="الأنشطة التعليمية" className="space-y-3">
        <h3 className="text-lg md:text-xl font-extrabold text-[#1E293B] px-1">
          الأنشطة التعليمية
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {learningCards.map((card, index) => renderCard(card, index))}
        </div>
      </section>
    </div>
  );
};
