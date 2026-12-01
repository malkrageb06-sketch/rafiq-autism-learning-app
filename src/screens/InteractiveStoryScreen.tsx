import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  Home,
  PauseCircle,
  RotateCcw,
  Sparkles,
  Star,
  Volume2,
} from 'lucide-react';
import { EMOTIONS_CITY_STORY } from '../data/interactiveStoryData';
import { toArabicDigits } from '../data/learningData';
import { ProgressState, ScreenId } from '../types/rafiq';
import { StoryScenePlayer } from '../components/StoryScenePlayer';
import { ShapesIslandStoryView } from '../components/ShapesIslandStoryView';
import { RafiqCompanionAvatar } from '../components/Illustrations';
import { playGentleTap, playSuccessChime, playTryAgainNote, speakArabic } from '../utils/audio';

export type InteractiveStoryId = 'emotions-city' | 'shapes-island';

interface InteractiveStoryScreenProps {
  initialStoryId?: InteractiveStoryId;
  progress: ProgressState;
  onCompleteStoryScene: (sceneId: string, starsReward: number) => boolean;
  onCompleteStoryFinal: (bonusStars: number) => boolean;
  onCompleteShapesScene: (sceneId: string, starsReward: number) => boolean;
  onCompleteShapesFinal: (bonusStars: number) => boolean;
  onNavigate: (screen: ScreenId) => void;
}

type StoryPhase = 'playing' | 'question' | 'completed';

export const InteractiveStoryScreen: React.FC<InteractiveStoryScreenProps> = ({
  initialStoryId = 'shapes-island',
  progress,
  onCompleteStoryScene,
  onCompleteStoryFinal,
  onCompleteShapesScene,
  onCompleteShapesFinal,
  onNavigate,
}) => {
  const [activeStoryId, setActiveStoryId] = useState<InteractiveStoryId>(initialStoryId);

  useEffect(() => {
    setActiveStoryId(initialStoryId);
  }, [initialStoryId]);

  const scenes = EMOTIONS_CITY_STORY.scenes;
  const totalScenes = scenes.length;

  const [sceneIndex, setSceneIndex] = useState(0);
  const [phase, setPhase] = useState<StoryPhase>('playing');
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [isCorrectAnswered, setIsCorrectAnswered] = useState(false);
  const [wrongChoiceIds, setWrongChoiceIds] = useState<string[]>([]);
  const [sceneStarsJustEarned, setSceneStarsJustEarned] = useState<number>(0);
  const [finalBonusJustEarned, setFinalBonusJustEarned] = useState<boolean>(false);

  const currentScene = scenes[sceneIndex];
  const alreadyCompletedStoryBefore = Boolean(
    progress.interactiveStories?.emotionsCityCompleted &&
      progress.interactiveStories?.completionBonusClaimed
  );

  // Progress bar percentage: reflects scenes progressed + completion
  const completedStepsCount =
    phase === 'completed'
      ? totalScenes
      : sceneIndex + (isCorrectAnswered ? 1 : phase === 'question' ? 0.5 : 0);
  const progressPercent = Math.min(100, Math.round((completedStepsCount / totalScenes) * 100));

  useEffect(() => {
    setSelectedChoiceId(null);
    setIsCorrectAnswered(false);
    setWrongChoiceIds([]);
    setSceneStarsJustEarned(0);
  }, [sceneIndex]);

  const handleSceneFinished = useCallback(() => {
    setPhase((prev) => (prev === 'playing' ? 'question' : prev));
  }, []);

  const handleManualPauseToQuestion = () => {
    playGentleTap(progress.soundEnabled);
    setPhase('question');
  };

  const handleChoiceClick = (choiceId: string) => {
    if (isCorrectAnswered) return;

    setSelectedChoiceId(choiceId);

    if (choiceId === currentScene.correctChoiceId) {
      playSuccessChime(progress.soundEnabled);
      setIsCorrectAnswered(true);
      const awarded = onCompleteStoryScene(currentScene.id, currentScene.starsReward);
      setSceneStarsJustEarned(awarded ? currentScene.starsReward : 0);
    } else {
      playTryAgainNote(progress.soundEnabled);
      setWrongChoiceIds((prev) => (prev.includes(choiceId) ? prev : [...prev, choiceId]));
    }
  };

  const handleNextScene = () => {
    playGentleTap(progress.soundEnabled);
    if (sceneIndex + 1 < totalScenes) {
      setSceneIndex((prev) => prev + 1);
      setPhase('playing');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const awardedFinal = onCompleteStoryFinal(EMOTIONS_CITY_STORY.completionStarsReward);
      setFinalBonusJustEarned(awardedFinal);
      playSuccessChime(progress.soundEnabled);
      setPhase('completed');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleReplayStory = () => {
    playGentleTap(progress.soundEnabled);
    setSceneIndex(0);
    setPhase('playing');
    setSelectedChoiceId(null);
    setIsCorrectAnswered(false);
    setWrongChoiceIds([]);
    setSceneStarsJustEarned(0);
    setFinalBonusJustEarned(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (activeStoryId === 'shapes-island') {
    return (
      <ShapesIslandStoryView
        progress={progress}
        onCompleteScene={onCompleteShapesScene}
        onCompleteStory={onCompleteShapesFinal}
        onNavigate={onNavigate}
        onSwitchStory={() => {
          playGentleTap(progress.soundEnabled);
          setActiveStoryId('emotions-city');
        }}
      />
    );
  }

  if (phase === 'completed') {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Progress Bar Complete */}
        <section className="rafiq-card p-5 space-y-2.5">
          <div className="flex items-center justify-between text-sm font-extrabold">
            <span className="text-[#1E293B]">{EMOTIONS_CITY_STORY.title}</span>
            <span className="text-[#166534] tabular-nums">١٠٠٪ مكتمل</span>
          </div>
          <div className="w-full h-3.5 bg-[#E2E8F0] rounded-full overflow-hidden">
            <div className="h-full bg-[#4CAF50] rounded-full w-full transition-all duration-300" />
          </div>
        </section>

        {/* End Celebration & Rewards Card */}
        <section className="rafiq-card p-6 md:p-8 text-center space-y-6 border-2 border-[#FDE68A]">
          <div className="flex flex-col items-center gap-3">
            <div className="relative">
              <RafiqCompanionAvatar size={104} />
              <div className="w-10 h-10 rounded-full bg-[#FFC107] text-white flex items-center justify-center shadow-sm absolute -bottom-1 -left-2 border-2 border-white">
                <Award className="w-5 h-5" />
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#DCFCE7] text-[#166534] text-sm font-extrabold">
              <CheckCircle2 className="w-4 h-4" />
              <span>أتممت القصة التفاعلية بنجاح</span>
            </span>

            <h2 className="text-2xl md:text-3xl font-extrabold text-[#1E293B] text-balance">
              أحسنت يا بطل! 🌟
            </h2>
            <p className="text-base md:text-lg font-medium text-[#475569] max-w-lg mx-auto leading-relaxed">
              لقد رافقت رفيق في {EMOTIONS_CITY_STORY.title} وتعرّفت بلطف على السعادة والحزن والقلق والتعب.
            </p>
          </div>

          {/* Awarded Badge & 20 Stars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-right">
            <div className="rounded-3xl bg-[#FDF2F8] border-2 border-[#FBCFE8] p-5 flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#EC4899] text-white flex items-center justify-center text-2xl shrink-0 shadow-sm">
                🏅
              </div>
              <div>
                <div className="text-xs font-extrabold text-[#9D174D]">وسام جديد مكتسب</div>
                <div className="text-lg font-extrabold text-[#1E293B]">
                  {EMOTIONS_CITY_STORY.badgeTitle}
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-[#FEFCE8] border-2 border-[#FDE047] p-5 flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#FFC107] text-white flex items-center justify-center text-2xl shrink-0 shadow-sm">
                ⭐
              </div>
              <div>
                <div className="text-xs font-extrabold text-[#854D0E]">
                  {finalBonusJustEarned ? 'مكافأة إتمام القصة' : 'مكافأة القصة محفوظة'}
                </div>
                <div className="text-lg font-extrabold text-[#1E293B] tabular-nums">
                  +{toArabicDigits(EMOTIONS_CITY_STORY.completionStarsReward)} نجمة
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              playGentleTap(progress.soundEnabled);
              speakArabic(
                `مبارك يا بطل! حصلت على وسام صديق المشاعر وعشرين نجمة في قصة رحلة رفيق إلى مدينة المشاعر.`,
                progress.soundEnabled
              );
            }}
            className="min-h-[48px] px-6 py-2.5 rounded-full bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D70B8] text-sm font-extrabold inline-flex items-center gap-2 transition-colors"
          >
            <Volume2 className="w-5 h-5" />
            <span>استمع للتهنئة</span>
          </button>

          {/* Action Buttons: Replay Story & Return to Home */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
            <button
              type="button"
              onClick={handleReplayStory}
              className="min-h-[58px] px-6 py-3.5 rounded-full bg-[#4A90E2] hover:bg-[#3B7FD0] text-white text-base md:text-lg font-extrabold inline-flex items-center justify-center gap-2 rafiq-button-shadow transition-transform active:scale-[0.98]"
            >
              <RotateCcw className="w-5 h-5" />
              <span>إعادة القصة</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="min-h-[58px] px-6 py-3.5 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#1E293B] text-base md:text-lg font-extrabold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Home className="w-5 h-5" />
              <span>العودة إلى الرئيسية</span>
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Story Title & Progress Bar Header */}
      <section className="rafiq-card p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#EFF6FF] text-[#4A90E2] flex items-center justify-center shrink-0">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg md:text-xl font-extrabold text-[#1E293B] text-balance">
                {EMOTIONS_CITY_STORY.title}
              </h2>
              <p className="text-xs md:text-sm font-semibold text-[#64748B]">
                {currentScene.title}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playGentleTap(progress.soundEnabled);
                setActiveStoryId('shapes-island');
              }}
              className="min-h-[36px] px-3 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#475569] text-xs font-extrabold transition-colors"
            >
              تبديل القصة
            </button>
            {alreadyCompletedStoryBefore && (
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

        {/* Calm Scene Progress Bar */}
        <div className="space-y-1.5">
          <div className="w-full h-3.5 bg-[#E2E8F0] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#4CAF50] rounded-full transition-all duration-300"
              style={{ width: `${Math.max(8, progressPercent)}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs font-bold text-[#64748B] tabular-nums">
            <span>تقدم الرحلة</span>
            <span>{toArabicDigits(progressPercent)}٪</span>
          </div>
        </div>
      </section>

      {/* Scene Video / Animated Canvas Stage */}
      <StoryScenePlayer
        scene={currentScene}
        isPausedForQuestion={phase === 'question'}
        soundEnabled={progress.soundEnabled}
        onSceneFinished={handleSceneFinished}
      />

      {/* Story Narration Box (Playing Phase) */}
      {phase === 'playing' && (
        <section
          className="rafiq-card p-5 md:p-6 space-y-4 border-[1.5px]"
          style={{ backgroundColor: currentScene.softBg, borderColor: currentScene.borderColor }}
        >
          <div className="flex items-start justify-between gap-4">
            <p className="text-base md:text-lg font-bold text-[#1E293B] leading-relaxed">
              {currentScene.narrationText}
            </p>
            <button
              type="button"
              onClick={() => {
                playGentleTap(progress.soundEnabled);
                speakArabic(currentScene.narrationText, progress.soundEnabled);
              }}
              aria-label="استمع للنص"
              className="min-h-[46px] min-w-[46px] rounded-full bg-white hover:bg-[#F8FAFC] border border-[#CBD5E1] text-[#4A90E2] flex items-center justify-center shrink-0 shadow-sm"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="text-xs md:text-sm font-bold text-[#64748B]">
              شاهد المشهد ثم سنتوقف معاً لسؤال قصير ✨
            </span>

            <button
              type="button"
              onClick={handleManualPauseToQuestion}
              className="min-h-[50px] px-7 py-2.5 rounded-full bg-[#4A90E2] hover:bg-[#3B7FD0] text-white text-base font-extrabold inline-flex items-center gap-2 rafiq-button-shadow transition-transform active:scale-[0.98]"
            >
              <span>التالي: أجب عن السؤال</span>
              <ArrowLeft className="w-5 h-5" />
            </button>
          </div>
        </section>
      )}

      {/* Paused Question Card (Question Phase) */}
      {phase === 'question' && (
        <section className="rafiq-card p-5 md:p-7 space-y-5 border-2 border-[#BFDBFE]">
          {/* Pause Banner */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] px-4 py-3">
            <div className="flex items-center gap-2 text-[#1D4ED8] text-sm font-extrabold">
              <PauseCircle className="w-5 h-5 shrink-0" />
              <span>توقفت القصة مؤقتاً · حان وقت السؤال</span>
            </div>

            <button
              type="button"
              onClick={() => {
                playGentleTap(progress.soundEnabled);
                setPhase('playing');
              }}
              className="text-xs font-extrabold text-[#4A90E2] hover:underline inline-flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>إعادة مشاهدة المشهد</span>
            </button>
          </div>

          {/* Question Prompt + Audio */}
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-xl md:text-2xl font-extrabold text-[#1E293B] leading-snug">
              {currentScene.questionPrompt}
            </h3>
            <button
              type="button"
              onClick={() => {
                playGentleTap(progress.soundEnabled);
                speakArabic(currentScene.questionPrompt, progress.soundEnabled);
              }}
              aria-label="استمع للسؤال"
              className="min-h-[48px] min-w-[48px] rounded-full bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#BFDBFE] text-[#1D70B8] flex items-center justify-center shrink-0"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>

          {/* 3 Answer Choices */}
          <div className="grid grid-cols-1 gap-3.5">
            {currentScene.choices.map((choice) => {
              const isCorrect = choice.id === currentScene.correctChoiceId;
              const isChosenCorrect = isCorrectAnswered && isCorrect;
              const isWrongSelected = wrongChoiceIds.includes(choice.id);

              return (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => handleChoiceClick(choice.id)}
                  disabled={isCorrectAnswered}
                  className={`min-h-[68px] w-full rounded-2xl border-2 px-5 py-3.5 flex items-center justify-between gap-4 text-right transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A90E2] ${
                    isChosenCorrect
                      ? 'bg-[#DCFCE7] border-[#4CAF50] text-[#14532D] shadow-sm'
                      : isWrongSelected
                      ? 'bg-[#FFF7ED] border-[#FDBA74] text-[#9A3412]'
                      : isCorrectAnswered
                      ? 'bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B] opacity-75'
                      : 'bg-white hover:bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#93C5FD] text-[#1E293B] active:scale-[0.99]'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className="w-12 h-12 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-2xl shrink-0"
                      aria-hidden="true"
                    >
                      {choice.emoji}
                    </span>
                    <span className="text-base md:text-lg font-extrabold">{choice.label}</span>
                  </div>

                  {isChosenCorrect && (
                    <CheckCircle2 className="w-6 h-6 text-[#16A34A] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Calm Feedback & Next Button */}
          {selectedChoiceId && !isCorrectAnswered && (
            <div className="rounded-2xl bg-[#FFF7ED] border border-[#FED7AA] px-4 py-3.5 text-sm md:text-base font-bold text-[#9A3412] flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 shrink-0 text-[#F59E0B]" />
              <span>محاولة جميلة! فكر بهدوء واختر الإجابة الأنسب للمشهد 💙</span>
            </div>
          )}

          {isCorrectAnswered && (
            <div className="rounded-2xl bg-[#DCFCE7] border border-[#86EFAC] p-4 md:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-[#14532D] text-base md:text-lg font-extrabold">
                  <Sparkles className="w-5 h-5 text-[#16A34A] shrink-0" />
                  <span>{currentScene.encouragementMessage}</span>
                </div>

                {sceneStarsJustEarned > 0 && (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FEF9C3] border border-[#FDE047] text-[#854D0E] text-sm font-extrabold tabular-nums shrink-0">
                    <Star className="w-4 h-4 fill-[#FFC107] text-[#D97706]" />
                    <span>+{toArabicDigits(sceneStarsJustEarned)} نجوم</span>
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    playGentleTap(progress.soundEnabled);
                    speakArabic(currentScene.encouragementMessage, progress.soundEnabled);
                  }}
                  className="min-h-[44px] px-4 rounded-full bg-white hover:bg-[#F8FAFC] border border-[#BBF7D0] text-[#166534] text-sm font-extrabold inline-flex items-center gap-1.5"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>استمع للتشجيع</span>
                </button>

                <button
                  type="button"
                  onClick={handleNextScene}
                  className="min-h-[54px] px-8 py-3 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-base md:text-lg font-extrabold inline-flex items-center gap-2 rafiq-green-shadow transition-transform active:scale-[0.98]"
                >
                  <span>
                    {sceneIndex + 1 < totalScenes ? 'التالي' : 'عرض المكافأة والوسام 🏅'}
                  </span>
                  <ArrowLeft className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
