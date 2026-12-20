import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Home,
  Library,
  PauseCircle,
  RotateCcw,
  Sparkles,
  Star,
  Volume2,
} from 'lucide-react';
import {
  INTERACTIVE_LIBRARY_STORIES,
  LibraryStoryChoice,
  LibraryStoryDefinition,
  LibraryStoryId,
  RafiqStoryPose,
} from '../data/interactiveStoryData';
import { toArabicDigits } from '../data/learningData';
import { ProgressState, ScreenId } from '../types/rafiq';
import { StoryVideoPlayer } from '../components/StoryVideoPlayer';
import { SpeakButton } from '../components/SpeakButton';
import { RafiqMascotPose } from '../components/RafiqMascotPose';
import { playGentleTap, playSuccessChime, playTryAgainNote, speakArabic } from '../utils/audio';

interface InteractiveStoryScreenProps {
  progress: ProgressState;
  onCompleteChallenge: (
    storyId: LibraryStoryId,
    challengeId: string,
    starsReward: number
  ) => boolean;
  onCompleteStory: (storyId: LibraryStoryId) => void;
  onNavigate: (screen: ScreenId) => void;
}

const ChoiceAppleSvg: React.FC<{ colorHex: string }> = ({ colorHex }) => (
  <svg width="64" height="64" viewBox="0 0 80 80" fill="none" aria-hidden="true">
    <circle cx="40" cy="42" r="32" fill="#F8FAFC" />
    <path
      d="M40 23C31 23 21 30 21 44C21 57 30 67 37 67C39 67 40 65 40 65C40 65 41 67 43 67C50 67 59 57 59 44C59 30 49 23 40 23Z"
      fill={colorHex}
    />
    <path d="M40 23C40 17 42.5 13 47 10.5" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M41.5 16.5C47.5 14 52.5 16 53.5 20C48.5 22 44 20.5 41.5 16.5Z" fill="#4CAF50" />
    <ellipse
      cx="31"
      cy="37"
      rx="3.2"
      ry="6.5"
      transform="rotate(-16 31 37)"
      fill="#FFFFFF"
      fillOpacity="0.35"
    />
  </svg>
);

const VisualChoiceContent: React.FC<{ choice: LibraryStoryChoice }> = ({ choice }) => {
  if (choice.visualKind === 'apple') {
    return (
      <div className="flex flex-col items-center gap-2">
        <ChoiceAppleSvg colorHex={choice.colorHex ?? '#E5534B'} />
        <span className="text-base md:text-lg font-extrabold">{choice.label}</span>
      </div>
    );
  }

  if (choice.visualKind === 'color-swatch') {
    return (
      <div className="flex flex-col items-center gap-2.5">
        <span
          className="w-16 h-16 rounded-full border-4 border-white shadow-md"
          style={{ backgroundColor: choice.colorHex ?? '#4A90E2' }}
          aria-hidden="true"
        />
        <span className="text-base md:text-lg font-extrabold">{choice.label}</span>
      </div>
    );
  }

  const count = Math.max(1, Math.min(5, choice.countValue ?? 1));
  return (
    <div className="flex flex-col items-center gap-2">
      <span className="text-4xl md:text-5xl font-extrabold leading-none tabular-nums">
        {choice.label}
      </span>
      {choice.emoji && (
        <div className="flex items-center justify-center gap-1 flex-wrap text-lg" aria-hidden="true">
          {Array.from({ length: count }).map((_, idx) => (
            <span key={idx}>{choice.emoji}</span>
          ))}
        </div>
      )}
    </div>
  );
};

export const InteractiveStoryScreen: React.FC<InteractiveStoryScreenProps> = ({
  progress,
  onCompleteChallenge,
  onCompleteStory,
  onNavigate,
}) => {
  const [activeStoryId, setActiveStoryId] = useState<LibraryStoryId | null>(null);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [solvedInRun, setSolvedInRun] = useState<Record<string, boolean>>({});
  const [awardedNewStarsMap, setAwardedNewStarsMap] = useState<Record<string, boolean>>({});
  const [wrongChoiceIds, setWrongChoiceIds] = useState<string[]>([]);

  const activeStory: LibraryStoryDefinition | null = useMemo(
    () => INTERACTIVE_LIBRARY_STORIES.find((s) => s.id === activeStoryId) ?? null,
    [activeStoryId]
  );

  const scenes = activeStory?.scenes ?? [];
  const totalScenes = scenes.length;
  const currentScene = scenes[sceneIndex] ?? null;

  const isSolvedInRun = currentScene ? Boolean(solvedInRun[currentScene.id]) : false;

  // Reset per-scene wrong selections whenever changing scene
  useEffect(() => {
    setWrongChoiceIds([]);
  }, [sceneIndex, activeStoryId]);

  // Mark story completed when reaching final scene
  useEffect(() => {
    if (activeStory && currentScene?.kind === 'final') {
      onCompleteStory(activeStory.id);
    }
  }, [activeStory, currentScene?.kind, onCompleteStory]);

  const openStory = (storyId: LibraryStoryId) => {
    playGentleTap(progress.soundEnabled);
    setActiveStoryId(storyId);
    setSceneIndex(0);
    setSolvedInRun({});
    setAwardedNewStarsMap({});
    setWrongChoiceIds([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToLibrary = () => {
    playGentleTap(progress.soundEnabled);
    setActiveStoryId(null);
    setSceneIndex(0);
    setSolvedInRun({});
    setAwardedNewStarsMap({});
    setWrongChoiceIds([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplayStory = () => {
    playGentleTap(progress.soundEnabled);
    setSceneIndex(0);
    setSolvedInRun({});
    setAwardedNewStarsMap({});
    setWrongChoiceIds([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChoiceClick = (choiceId: string) => {
    if (!activeStory || !currentScene || currentScene.kind !== 'challenge' || isSolvedInRun) {
      return;
    }

    if (choiceId === currentScene.correctChoiceId) {
      playSuccessChime(progress.soundEnabled);
      const awarded = onCompleteChallenge(
        activeStory.id,
        currentScene.id,
        currentScene.starsReward
      );
      setSolvedInRun((prev) => ({ ...prev, [currentScene.id]: true }));
      setAwardedNewStarsMap((prev) => ({ ...prev, [currentScene.id]: awarded }));
      setWrongChoiceIds([]);
    } else {
      playTryAgainNote(progress.soundEnabled);
      setWrongChoiceIds((prev) => (prev.includes(choiceId) ? prev : [...prev, choiceId]));
    }
  };

  const handleNextScene = () => {
    if (!currentScene) return;
    if (currentScene.kind === 'challenge' && !isSolvedInRun) return;

    playGentleTap(progress.soundEnabled);
    if (sceneIndex + 1 < totalScenes) {
      setSceneIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevScene = () => {
    if (sceneIndex <= 0) return;
    playGentleTap(progress.soundEnabled);
    setSceneIndex((prev) => Math.max(0, prev - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // =========================================================================
  // VIEW 1: STORIES LIBRARY (Story Selection Screen)
  // =========================================================================
  if (!activeStory || !currentScene) {
    const colorCompleted = Boolean(progress.interactiveStories?.colorKingdomCompleted);
    const colorDoneChallenges =
      progress.interactiveStories?.colorKingdomCompletedChallenges?.length ?? 0;

    const numberCompleted = Boolean(progress.interactiveStories?.numberTreasureCompleted);
    const numberDoneChallenges =
      progress.interactiveStories?.numberTreasureCompletedChallenges?.length ?? 0;

    const getStoryStats = (storyId: LibraryStoryId) => {
      if (storyId === 'color-kingdom') {
        return {
          completed: colorCompleted,
          doneChallenges: colorDoneChallenges,
          totalChallenges: 4,
        };
      }
      return {
        completed: numberCompleted,
        doneChallenges: numberDoneChallenges,
        totalChallenges: 4,
      };
    };

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Library Intro Header Card */}
        <section className="rafiq-card p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-4 text-right">
            <RafiqMascotPose pose="welcome" size={88} className="shrink-0" />
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFF6FF] text-[#1D70B8] text-xs font-extrabold">
                <BookOpen className="w-3.5 h-3.5" />
                <span>مكتبة القصص التفاعلية</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-[#1E293B]">
                📖 القصص التفاعلية مع رفيق
              </h2>
              <p className="text-sm md:text-base font-medium text-[#475569]">
                اختر قصة هادئة وممتعة، وساعد رفيق في حل التحديات لجمع النجوم والأوسمة 🌟
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="min-h-[48px] px-5 py-2.5 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#1E293B] text-sm font-extrabold inline-flex items-center gap-2 shrink-0 transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>العودة إلى الرئيسية</span>
          </button>
        </section>

        {/* Two Story Cards Grid */}
        <section aria-label="اختر قصة تفاعلية" className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {INTERACTIVE_LIBRARY_STORIES.map((story, idx) => {
            const stats = getStoryStats(story.id);
            const storyPercent = stats.completed
              ? 100
              : Math.round((stats.doneChallenges / stats.totalChallenges) * 100);

            return (
              <div
                key={story.id}
                style={{ backgroundColor: story.cardBg, borderColor: story.cardBorder }}
                className="rounded-3xl border-2 p-6 flex flex-col justify-between gap-5 shadow-[0_8px_24px_rgba(30,41,59,0.06)]"
              >
                <div className="space-y-4">
                  {/* Top Row: Story Number + Completion Badge */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3.5 py-1 rounded-full bg-white/90 border border-[#E2E8F0] text-xs font-extrabold text-[#334155]">
                      القصة {toArabicDigits(idx + 1)}
                    </span>

                    {stats.completed ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] text-xs font-extrabold">
                        <CheckCircle2 className="w-4 h-4 text-[#4CAF50]" />
                        <span>مكتملة</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FEF9C3] border border-[#FDE047] text-[#854D0E] text-xs font-extrabold tabular-nums">
                        <Star className="w-3.5 h-3.5 fill-[#FFC107] text-[#D97706]" />
                        <span>+{toArabicDigits(20)} نجمة</span>
                      </span>
                    )}
                  </div>

                  {/* Story Preview & Title */}
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-white border border-[#E2E8F0] flex items-center justify-center text-3xl shrink-0 shadow-sm">
                      {story.cardEmoji}
                    </div>
                    <div className="space-y-1.5 text-right">
                      <h3 className="text-xl md:text-2xl font-extrabold text-[#1E293B]">
                        {story.title}
                      </h3>
                      <p className="text-sm md:text-base font-medium text-[#475569] leading-relaxed">
                        {story.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Challenge Progress & Award Preview */}
                  <div className="rounded-2xl bg-white/85 border border-[#E2E8F0] p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between text-xs font-extrabold text-[#475569] tabular-nums">
                      <span>
                        التحديات المنجزة: {toArabicDigits(stats.doneChallenges)} /{' '}
                        {toArabicDigits(stats.totalChallenges)}
                      </span>
                      <span className="text-[#1D70B8]">{toArabicDigits(storyPercent)}٪</span>
                    </div>
                    <div className="w-full h-2.5 bg-[#E2E8F0] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${Math.max(stats.doneChallenges > 0 ? 15 : 0, storyPercent)}%`,
                          backgroundColor: stats.completed ? '#4CAF50' : '#4A90E2',
                        }}
                      />
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#854D0E]">
                      <span>🏅</span>
                      <span>المكافأة: {story.awardTitle}</span>
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <button
                  type="button"
                  onClick={() => openStory(story.id)}
                  className="min-h-[54px] w-full px-6 py-3 rounded-full bg-[#4A90E2] hover:bg-[#3B7FD0] text-white text-base md:text-lg font-extrabold inline-flex items-center justify-center gap-2 rafiq-button-shadow transition-transform active:scale-[0.98]"
                >
                  <span>{stats.completed ? 'إعادة القصة' : 'ابدأ القصة'}</span>
                  <ArrowLeft className="w-5 h-5" />
                </button>
              </div>
            );
          })}
        </section>
      </div>
    );
  }

  // =========================================================================
  // VIEW 2: ACTIVE STORY SCENE PLAYER
  // =========================================================================
  const isStoryCompletedBefore =
    activeStory.id === 'color-kingdom'
      ? Boolean(progress.interactiveStories?.colorKingdomCompleted)
      : Boolean(progress.interactiveStories?.numberTreasureCompleted);

  const completedProgressSteps =
    currentScene.kind === 'final'
      ? totalScenes
      : sceneIndex + (currentScene.kind === 'intro' ? 0.5 : isSolvedInRun ? 1 : 0.4);
  const progressPercent = Math.min(
    100,
    Math.round((completedProgressSteps / totalScenes) * 100)
  );

  const activePose: RafiqStoryPose =
    currentScene.kind === 'final' || isSolvedInRun ? 'celebrating' : currentScene.rafiqPose;

  const isNextDisabled = currentScene.kind === 'challenge' && !isSolvedInRun;
  const justAwardedNewStars = Boolean(awardedNewStarsMap[currentScene.id]);

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Top Progress Card */}
      <section className="rafiq-card p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-[#EFF6FF] text-[#4A90E2] flex items-center justify-center text-xl shrink-0">
              {activeStory.cardEmoji}
            </div>
            <div className="min-w-0">
              <h2 className="text-lg md:text-xl font-extrabold text-[#1E293B] truncate">
                {activeStory.title}
              </h2>
              <p className="text-xs md:text-sm font-semibold text-[#64748B] truncate">
                {currentScene.title}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleBackToLibrary}
              className="min-h-[38px] px-3.5 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#334155] text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors"
            >
              <Library className="w-3.5 h-3.5" />
              <span>مكتبة القصص</span>
            </button>

            {isStoryCompletedBefore && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#DCFCE7] text-[#166534] text-xs font-extrabold">
                <Award className="w-3.5 h-3.5" />
                <span>مكتملة</span>
              </span>
            )}

            <span className="px-3.5 py-1.5 rounded-full bg-[#EFF6FF] text-[#1D70B8] text-xs md:text-sm font-extrabold tabular-nums">
              المشهد {toArabicDigits(sceneIndex + 1)} من {toArabicDigits(totalScenes)}
            </span>
          </div>
        </div>

        {/* Story Progress Bar */}
        <div className="space-y-1.5">
          <div className="w-full h-3.5 bg-[#E2E8F0] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#4CAF50] rounded-full transition-all duration-300"
              style={{ width: `${Math.max(10, progressPercent)}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs font-bold text-[#64748B] tabular-nums">
            <span>تقدم القصة</span>
            <span>{toArabicDigits(progressPercent)}٪</span>
          </div>
        </div>
      </section>

      {/* Scene Video / Illustration Stage */}
      <StoryVideoPlayer
        scene={currentScene}
        activePose={activePose}
        isChallengeSolved={isSolvedInRun}
        soundEnabled={progress.soundEnabled}
        fallbackVideoUrl={currentScene.kind === 'intro' ? activeStory.defaultVideoPath : undefined}
      />

      {/* Narration Card */}
      <section
        className="rafiq-card p-5 md:p-6 space-y-4 border-[1.5px]"
        style={{ backgroundColor: currentScene.softBg, borderColor: currentScene.borderColor }}
      >
        <div className="flex items-start justify-between gap-4">
          <p className="text-lg md:text-xl font-bold text-[#1E293B] leading-relaxed">
            {currentScene.narrationText}
          </p>
          <button
            type="button"
            onClick={() => {
              playGentleTap(progress.soundEnabled);
              speakArabic(currentScene.narrationText, progress.soundEnabled);
            }}
            aria-label="استمع للسرد"
            className="min-h-[48px] min-w-[48px] rounded-full bg-white hover:bg-[#F8FAFC] border border-[#CBD5E1] text-[#4A90E2] flex items-center justify-center shrink-0 shadow-sm"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>

        {/* Intro CTA: ابدأ المغامرة */}
        {currentScene.kind === 'intro' && (
          <div className="pt-1 flex justify-end">
            <button
              type="button"
              onClick={handleNextScene}
              className="min-h-[54px] px-8 py-3 rounded-full bg-[#4A90E2] hover:bg-[#3B7FD0] text-white text-base md:text-lg font-extrabold inline-flex items-center gap-2 rafiq-button-shadow transition-transform active:scale-[0.98]"
            >
              <span>{currentScene.ctaLabel ?? 'ابدأ المغامرة'}</span>
              <ArrowLeft className="w-5 h-5" />
            </button>
          </div>
        )}
      </section>

      {/* Interactive Challenge Card (Scenes 2-5) */}
      {currentScene.kind === 'challenge' && currentScene.choices && currentScene.questionPrompt && (
        <section className="rafiq-card p-5 md:p-7 space-y-5 border-2 border-[#BFDBFE]">
          {/* Pause Progression Banner */}
          {!isSolvedInRun && (
            <div className="rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] px-4 py-3 flex items-center gap-2.5 text-[#1D4ED8] text-sm font-extrabold">
              <PauseCircle className="w-5 h-5 shrink-0" />
              <span>توقفت القصة · اختر الإجابة الصحيحة للمتابعة مع رفيق</span>
            </div>
          )}

          {/* Question Prompt + Audio Button */}
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-xl md:text-2xl font-extrabold text-[#1E293B]">
              {currentScene.questionPrompt}
            </h3>
            <button
              type="button"
              onClick={() => {
                playGentleTap(progress.soundEnabled);
                speakArabic(currentScene.questionPrompt ?? '', progress.soundEnabled);
              }}
              aria-label="استمع للسؤال"
              className="min-h-[48px] min-w-[48px] rounded-full bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#BFDBFE] text-[#1D70B8] flex items-center justify-center shrink-0"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>

          {/* 3 Large Visual Answer Choices */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {currentScene.choices.map((choice) => {
              const isCorrectChoice = choice.id === currentScene.correctChoiceId;
              const isChosenCorrect = isSolvedInRun && isCorrectChoice;
              const isWrongSelected = wrongChoiceIds.includes(choice.id);

              return (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => handleChoiceClick(choice.id)}
                  disabled={isSolvedInRun}
                  className={`min-h-[132px] rounded-3xl border-2 p-4 flex flex-col items-center justify-center gap-2 text-center transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A90E2] ${
                    isChosenCorrect
                      ? 'bg-[#DCFCE7] border-[#4CAF50] text-[#14532D] shadow-sm scale-[1.01]'
                      : isWrongSelected
                      ? 'bg-[#FFF7ED] border-[#FDBA74] text-[#9A3412]'
                      : isSolvedInRun
                      ? 'bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B] opacity-70'
                      : 'bg-white hover:bg-[#F8FAFC] border-[#CBD5E1] hover:border-[#4A90E2] text-[#1E293B] active:scale-[0.98]'
                  }`}
                >
                  <VisualChoiceContent choice={choice} />
                  {isChosenCorrect && (
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#15803D]">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>إجابة صحيحة</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Friendly Retry Feedback */}
          {wrongChoiceIds.length > 0 && !isSolvedInRun && (
            <div className="rounded-2xl bg-[#FFF7ED] border border-[#FED7AA] px-4 py-3.5 text-sm md:text-base font-bold text-[#9A3412] flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 shrink-0 text-[#F59E0B]" />
                <span>محاولة جميلة! خذ وقتك وجرّب خياراً آخر بكل هدوء 💙</span>
              </div>
              <SpeakButton
                text="محاولة جميلة! خذ وقتك وجرّب خياراً آخر بكل هدوء"
                lang="ar"
                enabled={progress.soundEnabled}
                ariaLabel="استمع لرسالة التشجيع"
              />
            </div>
          )}

          {/* Celebration & Star Reward Feedback */}
          {isSolvedInRun && (
            <div className="rounded-2xl bg-[#DCFCE7] border border-[#86EFAC] p-4 md:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-[#14532D] text-base md:text-lg font-extrabold">
                  <Sparkles className="w-5 h-5 text-[#16A34A] shrink-0" />
                  <span>{currentScene.encouragementMessage}</span>
                </div>

                {justAwardedNewStars ? (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FEF9C3] border border-[#FDE047] text-[#854D0E] text-sm font-extrabold tabular-nums shrink-0">
                    <Star className="w-4 h-4 fill-[#FFC107] text-[#D97706]" />
                    <span>+{toArabicDigits(currentScene.starsReward)} نجوم</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FEF9C3] border border-[#FDE047] text-[#854D0E] text-xs font-extrabold shrink-0">
                    <span>نجوم هذا التحدي محفوظة مسبقاً ⭐</span>
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  playGentleTap(progress.soundEnabled);
                  speakArabic(currentScene.encouragementMessage, progress.soundEnabled);
                }}
                className="min-h-[42px] px-4 rounded-full bg-white hover:bg-[#F8FAFC] border border-[#BBF7D0] text-[#166534] text-sm font-extrabold inline-flex items-center gap-1.5"
              >
                <Volume2 className="w-4 h-4" />
                <span>استمع للتشجيع</span>
              </button>
            </div>
          )}
        </section>
      )}

      {/* Final Scene Award & Actions Card (Scene 6) */}
      {currentScene.kind === 'final' && (
        <section className="rafiq-card p-6 md:p-8 text-center space-y-6 border-2 border-[#FDE68A]">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#DCFCE7] text-[#166534] text-sm font-extrabold">
              <CheckCircle2 className="w-4 h-4" />
              <span>اكتملت القصة بنجاح!</span>
            </span>

            <h3 className="text-2xl md:text-3xl font-extrabold text-[#1E293B]">
              {currentScene.narrationText}
            </h3>
          </div>

          {/* Award Card */}
          <div className="max-w-md mx-auto rounded-3xl bg-[#FEFCE8] border-2 border-[#FDE047] p-5 flex items-center justify-center gap-4 text-right">
            <div className="w-14 h-14 rounded-2xl bg-[#FFC107] text-white flex items-center justify-center text-3xl shrink-0 shadow-sm">
              🏅
            </div>
            <div>
              <div className="text-xs font-extrabold text-[#854D0E]">وسام الإنجاز المكتسب</div>
              <div className="text-xl font-extrabold text-[#1E293B]">{activeStory.awardTitle}</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              playGentleTap(progress.soundEnabled);
              speakArabic(
                `${currentScene.narrationText} حصلت على ${activeStory.awardTitle}.`,
                progress.soundEnabled
              );
            }}
            className="min-h-[46px] px-6 py-2 rounded-full bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D70B8] text-sm font-extrabold inline-flex items-center gap-2 transition-colors"
          >
            <Volume2 className="w-5 h-5" />
            <span>استمع للتهنئة</span>
          </button>

          {/* Final Actions: Replay, Back to Library, Return Home */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <button
              type="button"
              onClick={handleReplayStory}
              className="min-h-[54px] px-5 py-3 rounded-full bg-[#4A90E2] hover:bg-[#3B7FD0] text-white text-base font-extrabold inline-flex items-center justify-center gap-2 rafiq-button-shadow transition-transform active:scale-[0.98]"
            >
              <RotateCcw className="w-5 h-5" />
              <span>إعادة القصة</span>
            </button>

            <button
              type="button"
              onClick={handleBackToLibrary}
              className="min-h-[54px] px-5 py-3 rounded-full bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D70B8] text-base font-extrabold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Library className="w-5 h-5" />
              <span>العودة إلى المكتبة</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="min-h-[54px] px-5 py-3 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#1E293B] text-base font-extrabold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Home className="w-5 h-5" />
              <span>العودة إلى الرئيسية</span>
            </button>
          </div>
        </section>
      )}

      {/* Bottom Navigation Row: Previous & Next */}
      <section className="flex items-center justify-between gap-4 pt-1">
        <button
          type="button"
          onClick={handlePrevScene}
          disabled={sceneIndex === 0}
          className={`min-h-[54px] px-6 py-3 rounded-full text-base font-extrabold inline-flex items-center gap-2 transition-colors ${
            sceneIndex === 0
              ? 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed'
              : 'bg-white hover:bg-[#F8FAFC] border border-[#CBD5E1] text-[#1E293B]'
          }`}
        >
          <ArrowRight className="w-5 h-5" />
          <span>السابق</span>
        </button>

        {currentScene.kind !== 'final' && (
          <button
            type="button"
            onClick={handleNextScene}
            disabled={isNextDisabled}
            className={`min-h-[54px] px-8 py-3 rounded-full text-base md:text-lg font-extrabold inline-flex items-center gap-2 transition-all ${
              isNextDisabled
                ? 'bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
                : 'bg-[#4CAF50] hover:bg-[#43A047] text-white rafiq-green-shadow active:scale-[0.98]'
            }`}
          >
            <span>التالي</span>
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}
      </section>
    </div>
  );
};
