import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Grid2X2,
  Home,
  Layers,
  Sparkles,
  Star,
  Trophy,
  Volume2,
} from 'lucide-react';
import {
  buildEnglishLetterQuestions,
  buildEnglishLevelQuestions,
  ENGLISH_ALPHABET_DATA,
  ENGLISH_LEVELS,
  EnglishLetterItem,
} from '../data/alphabetData';
import { toArabicDigits } from '../data/learningData';
import { ProgressState, ScreenId } from '../types/rafiq';
import { RafiqMascotPose } from '../components/RafiqMascotPose';
import { LetterTracingCanvas } from '../components/LetterTracingCanvas';
import { SpeakButton } from '../components/SpeakButton';
import { AlphabetQuizView } from '../components/AlphabetQuizView';
import { playGentleTap, speakLocalEnglish } from '../utils/audio';

interface EnglishAlphabetScreenProps {
  progress: ProgressState;
  onSolveQuestion: (questionId: string, starsReward: number) => boolean;
  onCompleteLetter: (letterId: string) => void;
  onCompleteLevel: (level: number) => void;
  onNavigate: (screen: ScreenId) => void;
}

type ModuleTab = 'grid' | 'levels' | 'achievements';

export const EnglishAlphabetScreen: React.FC<EnglishAlphabetScreenProps> = ({
  progress,
  onSolveQuestion,
  onCompleteLetter,
  onCompleteLevel,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<ModuleTab>('grid');
  const [selectedLetterId, setSelectedLetterId] = useState<string | null>(null);
  const [activeLevel, setActiveLevel] = useState<number | null>(null);

  const completedLetters = progress.alphabet?.englishCompletedLetters ?? [];
  const completedLevels = progress.alphabet?.englishCompletedLevels ?? [];
  const solvedQuestions = progress.alphabet?.englishSolvedQuestionIds ?? [];

  const completedCount = completedLetters.length;
  const totalLetters = ENGLISH_ALPHABET_DATA.length;
  const progressPercent = Math.round((completedCount / totalLetters) * 100);

  const selectedLetterIndex = useMemo(
    () => ENGLISH_ALPHABET_DATA.findIndex((item) => item.id === selectedLetterId),
    [selectedLetterId]
  );
  const selectedLetter: EnglishLetterItem | null =
    selectedLetterIndex >= 0 ? ENGLISH_ALPHABET_DATA[selectedLetterIndex] : null;

  const letterQuestions = useMemo(
    () => (selectedLetter ? buildEnglishLetterQuestions(selectedLetter) : []),
    [selectedLetter]
  );

  const levelQuestions = useMemo(
    () => (activeLevel !== null ? buildEnglishLevelQuestions(activeLevel) : []),
    [activeLevel]
  );

  const englishHeroUnlocked =
    completedCount >= totalLetters || completedLevels.length >= ENGLISH_LEVELS.length;
  const alphabetStarUnlocked =
    (progress.alphabet?.arabicCompletedLetters?.length ?? 0) + completedCount >= 15;

  // =========================================================================
  // INDIVIDUAL ENGLISH LETTER LESSON VIEW
  // =========================================================================
  if (selectedLetter) {
    const isLetterDone = completedLetters.includes(selectedLetter.id);
    const prevLetter =
      selectedLetterIndex > 0 ? ENGLISH_ALPHABET_DATA[selectedLetterIndex - 1] : null;
    const nextLetter =
      selectedLetterIndex + 1 < totalLetters
        ? ENGLISH_ALPHABET_DATA[selectedLetterIndex + 1]
        : null;

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Top Letter Navigation Bar */}
        <section className="rafiq-card p-4 md:p-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              playGentleTap(progress.soundEnabled);
              setSelectedLetterId(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="min-h-[44px] px-4 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#1E293B] text-sm font-extrabold inline-flex items-center gap-2"
          >
            <Grid2X2 className="w-4 h-4" />
            <span>شبكة الحروف الإنجليزية</span>
          </button>

          <div className="flex items-center gap-2">
            {isLetterDone && (
              <span className="inline-flex items-center gap-1 text-xs md:text-sm font-extrabold text-[#166534]">
                <CheckCircle2 className="w-4 h-4 text-[#4CAF50]" />
                <span>تم إتمام الحرف</span>
              </span>
            )}
            <span className="text-xs md:text-sm font-bold text-[#64748B] tabular-nums">
              الحرف {toArabicDigits(selectedLetterIndex + 1)} من {toArabicDigits(totalLetters)}
            </span>
          </div>
        </section>

        {/* Rafiq Intro + Uppercase/Lowercase Card + Separate English Audio */}
        <section
          className="rafiq-card p-6 md:p-8 border-2 space-y-6"
          style={{
            backgroundColor: selectedLetter.softBg,
            borderColor: selectedLetter.borderColor,
          }}
        >
          <div className="flex flex-col sm:flex-row items-center gap-4 rounded-3xl bg-white/90 border border-[#E2E8F0] p-4">
            <RafiqMascotPose pose="pointing" size={82} className="shrink-0" />
            <div className="flex-1 text-center sm:text-right space-y-1">
              <div className="text-xs font-extrabold text-[#1D70B8]">رفيق يعلّمك الحرف الإنجليزي</div>
              <p className="text-base md:text-lg font-bold text-[#1E293B]">
                {selectedLetter.rafiqIntro}
              </p>
            </div>
            <SpeakButton
              text={selectedLetter.rafiqIntro}
              lang="ar"
              enabled={progress.soundEnabled}
              ariaLabel="استمع لشرح رفيق"
              size="md"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            {/* Uppercase + Lowercase Letter Card */}
            <div className="rounded-3xl bg-white border-2 border-[#E2E8F0] p-6 flex flex-col items-center justify-between gap-4 text-center shadow-sm">
              <div className="text-sm font-extrabold text-[#64748B]">
                الحرف الكبير والصغير
              </div>

              <div
                dir="ltr"
                className="w-full py-5 rounded-3xl flex items-baseline justify-center gap-5 font-extrabold shadow-inner"
                style={{
                  backgroundColor: selectedLetter.softBg,
                  color: selectedLetter.accentColor,
                }}
              >
                <span style={{ fontSize: '5rem', lineHeight: 1 }}>{selectedLetter.upper}</span>
                <span className="opacity-85" style={{ fontSize: '4.2rem', lineHeight: 1 }}>
                  {selectedLetter.lower}
                </span>
              </div>

              <button
                type="button"
                onClick={() => speakLocalEnglish(selectedLetter.spokenLetter, progress.soundEnabled)}
                className="min-h-[54px] w-full px-6 py-3 rounded-full bg-[#4A90E2] hover:bg-[#3B7FD0] text-white text-base md:text-lg font-extrabold inline-flex items-center justify-center gap-2 rafiq-button-shadow transition-transform active:scale-[0.98]"
              >
                <Volume2 className="w-5 h-5" />
                <span>نطق الحرف بالإنجليزية ({selectedLetter.upper})</span>
              </button>
            </div>

            {/* Illustrated Example Word Card */}
            <div className="rounded-3xl bg-white border-2 border-[#E2E8F0] p-6 flex flex-col items-center justify-between gap-4 text-center shadow-sm">
              <div className="text-sm font-extrabold text-[#64748B]">كلمة تبدأ بالحرف</div>

              <div className="flex flex-col items-center gap-2">
                <div
                  className="w-28 h-28 rounded-3xl flex items-center justify-center text-7xl border"
                  style={{
                    backgroundColor: selectedLetter.softBg,
                    borderColor: selectedLetter.borderColor,
                  }}
                >
                  {selectedLetter.emoji}
                </div>
                <div dir="ltr" className="text-3xl font-extrabold text-[#1E293B]">
                  {selectedLetter.exampleWord}
                </div>
                <div className="text-sm font-bold text-[#64748B]">
                  ({selectedLetter.exampleWordArabicMeaning})
                </div>
              </div>

              <button
                type="button"
                onClick={() => speakLocalEnglish(selectedLetter.exampleWord, progress.soundEnabled)}
                className="min-h-[54px] w-full px-6 py-3 rounded-full bg-[#4CAF50] hover:bg-[#43A047] text-white text-base md:text-lg font-extrabold inline-flex items-center justify-center gap-2 rafiq-green-shadow transition-transform active:scale-[0.98]"
              >
                <Volume2 className="w-5 h-5" />
                <span>نطق الكلمة: {selectedLetter.exampleWord}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Letter Tracing (Uppercase & Lowercase) */}
        <LetterTracingCanvas
          primaryGlyph={selectedLetter.upper}
          secondaryGlyph={selectedLetter.lower}
          primaryLabel="الحرف الكبير"
          secondaryLabel="الحرف الصغير"
          language="en"
          soundEnabled={progress.soundEnabled}
          isAlreadyCompleted={isLetterDone}
          onComplete={() => onCompleteLetter(selectedLetter.id)}
        />

        {/* Interactive Letter Quiz (3 Questions for this Letter) */}
        <AlphabetQuizView
          title={`اختبار حرف ${selectedLetter.upper} ${selectedLetter.lower}`}
          questions={letterQuestions}
          soundEnabled={progress.soundEnabled}
          solvedQuestionIds={solvedQuestions}
          onSolveQuestion={onSolveQuestion}
          onFinishQuiz={() => onCompleteLetter(selectedLetter.id)}
        />

        {/* Previous / Next Letter Navigation */}
        <section className="flex items-center justify-between gap-4 pt-1">
          <button
            type="button"
            disabled={!prevLetter}
            onClick={() => {
              if (!prevLetter) return;
              playGentleTap(progress.soundEnabled);
              setSelectedLetterId(prevLetter.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`min-h-[52px] px-6 py-3 rounded-full text-base font-extrabold inline-flex items-center gap-2 ${
              prevLetter
                ? 'bg-white hover:bg-[#F8FAFC] border border-[#CBD5E1] text-[#1E293B]'
                : 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed'
            }`}
          >
            <ArrowRight className="w-5 h-5" />
            <span>الحرف السابق</span>
          </button>

          <button
            type="button"
            disabled={!nextLetter}
            onClick={() => {
              if (!nextLetter) return;
              playGentleTap(progress.soundEnabled);
              setSelectedLetterId(nextLetter.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`min-h-[52px] px-6 py-3 rounded-full text-base font-extrabold inline-flex items-center gap-2 ${
              nextLetter
                ? 'bg-[#4A90E2] hover:bg-[#3B7FD0] text-white rafiq-button-shadow'
                : 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed'
            }`}
          >
            <span>الحرف التالي</span>
            <ArrowLeft className="w-5 h-5" />
          </button>
        </section>
      </div>
    );
  }

  // =========================================================================
  // MAIN ENGLISH ALPHABET HUB (GRID / 6 LEVELS / ACHIEVEMENTS)
  // =========================================================================
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header & Progress Overview Card */}
      <section className="rafiq-card p-6 md:p-8 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-center gap-4 text-right">
            <RafiqMascotPose pose="welcome" size={88} className="shrink-0" />
            <div className="space-y-1.5">
              <div className="text-xs md:text-sm font-extrabold text-[#1D70B8] tabular-nums">
                تعلمت {toArabicDigits(completedCount)} من {toArabicDigits(totalLetters)} حرفاً
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-[#1E293B]">
                🔠 تعلم الحروف الإنجليزية
              </h2>
              <p className="text-sm md:text-base font-medium text-[#475569]">
                تعلّم الحروف الإنجليزية الـ ٢٦ (الكبيرة والصغيرة) بالنطق الصحيح والكلمات المصورة والتتبع.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="min-h-[48px] px-5 py-2.5 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#1E293B] text-sm font-extrabold inline-flex items-center justify-center gap-2 shrink-0"
          >
            <Home className="w-4 h-4" />
            <span>العودة إلى الرئيسية</span>
          </button>
        </div>

        {/* Calm Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs md:text-sm font-bold text-[#475569] tabular-nums">
            <span>تقدم الحروف الإنجليزية</span>
            <span>{toArabicDigits(progressPercent)}٪ مكتمل</span>
          </div>
          <div className="w-full h-3.5 bg-[#E2E8F0] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#4CAF50] rounded-full transition-all duration-300"
              style={{ width: `${Math.max(completedCount > 0 ? 5 : 0, progressPercent)}%` }}
            />
          </div>
        </div>

        {/* Clean Module Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => {
              playGentleTap(progress.soundEnabled);
              setActiveTab('grid');
              setActiveLevel(null);
            }}
            className={`min-h-[46px] px-5 rounded-2xl text-sm md:text-base font-extrabold inline-flex items-center gap-2 transition-colors ${
              activeTab === 'grid'
                ? 'bg-[#4A90E2] text-white'
                : 'bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]'
            }`}
          >
            <Grid2X2 className="w-4 h-4" />
            <span>شبكة الحروف (٢٦)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playGentleTap(progress.soundEnabled);
              setActiveTab('levels');
            }}
            className={`min-h-[46px] px-5 rounded-2xl text-sm md:text-base font-extrabold inline-flex items-center gap-2 transition-colors ${
              activeTab === 'levels'
                ? 'bg-[#4A90E2] text-white'
                : 'bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>المستويات والتحديات (٦)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playGentleTap(progress.soundEnabled);
              setActiveTab('achievements');
              setActiveLevel(null);
            }}
            className={`min-h-[46px] px-5 rounded-2xl text-sm md:text-base font-extrabold inline-flex items-center gap-2 transition-colors ${
              activeTab === 'achievements'
                ? 'bg-[#4A90E2] text-white'
                : 'bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]'
            }`}
          >
            <Trophy className="w-4 h-4" />
            <span>التقدم والإنجازات</span>
          </button>
        </div>
      </section>

      {/* TAB 1: ALL 26 ENGLISH LETTERS GRID */}
      {activeTab === 'grid' && (
        <section
          aria-label="شبكة الحروف الإنجليزية"
          dir="ltr"
          className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3.5"
        >
          {ENGLISH_ALPHABET_DATA.map((item) => {
            const isDone = completedLetters.includes(item.id);

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  playGentleTap(progress.soundEnabled);
                  setSelectedLetterId(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                style={{ backgroundColor: item.softBg, borderColor: item.borderColor }}
                className="relative rounded-3xl border-2 p-4 min-h-[146px] flex flex-col items-center justify-between gap-2 text-center shadow-sm transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <div className="w-full flex items-center justify-between text-sm">
                  <span>{item.emoji}</span>
                  {isDone && <CheckCircle2 className="w-4 h-4 text-[#4CAF50]" />}
                </div>

                <div
                  className="text-4xl font-extrabold leading-none flex items-baseline gap-1.5"
                  style={{ color: item.accentColor }}
                >
                  <span>{item.upper}</span>
                  <span className="text-3xl opacity-80">{item.lower}</span>
                </div>

                <div className="space-y-0.5">
                  <div className="text-sm font-extrabold text-[#1E293B]">{item.exampleWord}</div>
                  <div className="text-xs font-semibold text-[#64748B]">
                    {item.exampleWordArabicMeaning}
                  </div>
                </div>
              </button>
            );
          })}
        </section>
      )}

      {/* TAB 2: 6 ENGLISH LEARNING LEVELS */}
      {activeTab === 'levels' && (
        <div className="space-y-5">
          {activeLevel === null ? (
            <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ENGLISH_LEVELS.map((lvl) => {
                const isLevelDone = completedLevels.includes(lvl.level);
                return (
                  <button
                    key={lvl.level}
                    type="button"
                    onClick={() => {
                      playGentleTap(progress.soundEnabled);
                      setActiveLevel(lvl.level);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    style={{ backgroundColor: lvl.softBg, borderColor: lvl.borderColor }}
                    className="rounded-3xl border-2 p-6 text-right flex flex-col justify-between gap-4 shadow-sm transition-transform hover:-translate-y-0.5 active:scale-[0.99]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold" style={{ color: lvl.accentColor }}>
                        {lvl.typeLabel}
                      </span>
                      {isLevelDone && (
                        <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#166534]">
                          <CheckCircle2 className="w-4 h-4 text-[#4CAF50]" />
                          <span>مكتمل</span>
                        </span>
                      )}
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-xl font-extrabold text-[#1E293B]">{lvl.title}</h3>
                      <p className="text-sm font-medium text-[#475569]">{lvl.subtitle}</p>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-xs font-bold text-[#854D0E] inline-flex items-center gap-1">
                        <Star className="w-4 h-4 fill-[#FFC107] text-[#D97706]" />
                        <span>+٥ نجوم لكل سؤال</span>
                      </span>
                      <span
                        className="px-4 py-1.5 rounded-full text-white text-sm font-extrabold"
                        style={{ backgroundColor: lvl.accentColor }}
                      >
                        ابدأ المستوى
                      </span>
                    </div>
                  </button>
                );
              })}
            </section>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    playGentleTap(progress.soundEnabled);
                    setActiveLevel(null);
                  }}
                  className="min-h-[44px] px-5 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#1E293B] text-sm font-extrabold inline-flex items-center gap-2"
                >
                  <ArrowRight className="w-4 h-4" />
                  <span>كل مستويات الحروف الإنجليزية</span>
                </button>
              </div>

              <AlphabetQuizView
                title={
                  ENGLISH_LEVELS.find((l) => l.level === activeLevel)?.title ??
                  `المستوى ${toArabicDigits(activeLevel)}`
                }
                questions={levelQuestions}
                soundEnabled={progress.soundEnabled}
                solvedQuestionIds={solvedQuestions}
                onSolveQuestion={onSolveQuestion}
                onFinishQuiz={() => onCompleteLevel(activeLevel)}
              />
            </div>
          )}
        </div>
      )}

      {/* TAB 3: PROGRESS & ACHIEVEMENTS */}
      {activeTab === 'achievements' && (
        <section className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rafiq-card p-5 text-center space-y-1">
              <div className="text-sm font-bold text-[#64748B]">الحروف المكتملة</div>
              <div className="text-2xl font-extrabold text-[#4A90E2] tabular-nums">
                {toArabicDigits(completedCount)} / {toArabicDigits(totalLetters)}
              </div>
            </div>

            <div className="rafiq-card p-5 text-center space-y-1">
              <div className="text-sm font-bold text-[#64748B]">المستويات المنجزة</div>
              <div className="text-2xl font-extrabold text-[#4CAF50] tabular-nums">
                {toArabicDigits(completedLevels.length)} / {toArabicDigits(ENGLISH_LEVELS.length)}
              </div>
            </div>

            <div className="rafiq-card p-5 text-center space-y-1">
              <div className="text-sm font-bold text-[#64748B]">الأسئلة المحلولة</div>
              <div className="text-2xl font-extrabold text-[#D97706] tabular-nums">
                {toArabicDigits(solvedQuestions.length)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              className={`rafiq-card p-6 flex items-center gap-4 border-2 ${
                englishHeroUnlocked ? 'border-[#FDE047] bg-[#FEFCE8]' : 'border-[#E2E8F0]'
              }`}
            >
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shrink-0 ${
                  englishHeroUnlocked ? 'bg-[#FFC107] text-white' : 'bg-[#F1F5F9] text-[#94A3B8]'
                }`}
              >
                🏅
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-extrabold text-[#1E293B]">وسام بطل الحروف الإنجليزية</h3>
                <p className="text-sm font-medium text-[#475569]">
                  {englishHeroUnlocked
                    ? 'مكتسب! أتممت رحلة الحروف الإنجليزية بنجاح 🌟'
                    : 'أكمل جميع الحروف الإنجليزية الـ ٢٦ أو المستويات الـ ٦ للفتح'}
                </p>
              </div>
            </div>

            <div
              className={`rafiq-card p-6 flex items-center gap-4 border-2 ${
                alphabetStarUnlocked ? 'border-[#86EFAC] bg-[#F0FDF4]' : 'border-[#E2E8F0]'
              }`}
            >
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shrink-0 ${
                  alphabetStarUnlocked ? 'bg-[#4CAF50] text-white' : 'bg-[#F1F5F9] text-[#94A3B8]'
                }`}
              >
                {alphabetStarUnlocked ? <Sparkles className="w-8 h-8" /> : <Award className="w-8 h-8" />}
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-extrabold text-[#1E293B]">⭐ نجم الحروف</h3>
                <p className="text-sm font-medium text-[#475569]">
                  {alphabetStarUnlocked
                    ? 'مكتسب! تعلّمت ١٥ حرفاً أو أكثر في تطبيق رفيق!'
                    : 'تعلّم ١٥ حرفاً من الحروف العربية والإنجليزية للفتح'}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
