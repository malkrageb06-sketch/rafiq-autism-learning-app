import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Home,
  Lock,
  RotateCcw,
  Sparkles,
  Star,
  Unlock,
  Volume2,
} from 'lucide-react';
import { SHAPES_ISLAND_STORY, ShapeKeyId } from '../data/interactiveStoryData';
import { toArabicDigits } from '../data/learningData';
import { ProgressState, ScreenId } from '../types/rafiq';
import { ShapeIllustration } from './Illustrations';
import { playGentleTap, playSuccessChime, playTryAgainNote, speakArabic } from '../utils/audio';
import { SpeakButton } from './SpeakButton';
import gateImg from '../assets/images/shapes_island_gate_1796099682288.jpg';
import meadowImg from '../assets/images/shapes_island_meadow_1796099683602.jpg';
import celebrationImg from '../assets/images/shapes_island_celebration_1796099684221.jpg';

interface ShapesIslandStoryViewProps {
  progress: ProgressState;
  onCompleteScene: (sceneId: string, starsReward: number) => boolean;
  onCompleteStory: (bonusStars: number) => boolean;
  onNavigate: (screen: ScreenId) => void;
  onSwitchStory?: () => void;
}

type ShapesStoryPhase = 'story' | 'completed';

export const ShapesIslandStoryView: React.FC<ShapesIslandStoryViewProps> = ({
  progress,
  onCompleteScene,
  onCompleteStory,
  onNavigate,
  onSwitchStory,
}) => {
  const scenes = SHAPES_ISLAND_STORY.scenes;
  const totalScenes = scenes.length;

  const [sceneIndex, setSceneIndex] = useState(0);
  const [phase, setPhase] = useState<ShapesStoryPhase>('story');
  const [unlockedShapes, setUnlockedShapes] = useState<ShapeKeyId[]>([]);
  const [selectedChoiceId, setSelectedChoiceId] = useState<ShapeKeyId | null>(null);
  const [wrongChoiceIds, setWrongChoiceIds] = useState<ShapeKeyId[]>([]);
  const [isSceneSolved, setIsSceneSolved] = useState(false);
  const [sceneStarsJustEarned, setSceneStarsJustEarned] = useState(0);
  const [finalBonusJustEarned, setFinalBonusJustEarned] = useState(false);

  const currentScene = scenes[sceneIndex];
  const alreadyCompletedBefore = Boolean(
    progress.interactiveStories?.shapesIslandCompleted &&
      progress.interactiveStories?.shapesIslandBonusClaimed
  );

  const completedSteps =
    phase === 'completed'
      ? totalScenes
      : sceneIndex + (isSceneSolved ? 1 : currentScene.kind === 'intro' ? 0.2 : 0.4);
  const progressPercent = Math.min(100, Math.round((completedSteps / totalScenes) * 100));

  useEffect(() => {
    setSelectedChoiceId(null);
    setWrongChoiceIds([]);
    setIsSceneSolved(false);
    setSceneStarsJustEarned(0);
  }, [sceneIndex]);

  const handleStartAdventure = () => {
    playGentleTap(progress.soundEnabled);
    setSceneIndex(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectShapeChoice = (choiceId: ShapeKeyId) => {
    if (isSceneSolved || currentScene.kind !== 'shape-challenge' || !currentScene.targetShape) {
      return;
    }

    setSelectedChoiceId(choiceId);

    if (choiceId === currentScene.targetShape) {
      playSuccessChime(progress.soundEnabled);
      setIsSceneSolved(true);
      setUnlockedShapes((prev) =>
        prev.includes(currentScene.targetShape!) ? prev : [...prev, currentScene.targetShape!]
      );
      const awarded = onCompleteScene(currentScene.id, currentScene.starsReward);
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
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const awardedFinal = onCompleteStory(SHAPES_ISLAND_STORY.completionStarsReward);
      setFinalBonusJustEarned(awardedFinal);
      playSuccessChime(progress.soundEnabled);
      setPhase('completed');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleReplay = () => {
    playGentleTap(progress.soundEnabled);
    setSceneIndex(0);
    setPhase('story');
    setUnlockedShapes([]);
    setSelectedChoiceId(null);
    setWrongChoiceIds([]);
    setIsSceneSolved(false);
    setSceneStarsJustEarned(0);
    setFinalBonusJustEarned(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getSceneImage = () => {
    if (phase === 'completed') return celebrationImg;
    if (currentScene.kind === 'intro') return gateImg;
    return meadowImg;
  };

  const renderShapeKeysBar = (allLit = false) => (
    <div className="grid grid-cols-4 gap-2 pt-1">
      {SHAPES_ISLAND_STORY.shapeKeys.map((keyItem) => {
        const isLit = allLit || unlockedShapes.includes(keyItem.id);
        return (
          <div
            key={keyItem.id}
            className={`rounded-2xl border px-2 py-2 flex flex-col items-center gap-1 text-center transition-all duration-300 ${
              isLit
                ? 'bg-white border-[#86EFAC] shadow-sm'
                : 'bg-[#F8FAFC] border-[#E2E8F0] opacity-75'
            }`}
          >
            <div className="relative">
              <ShapeIllustration shapeId={keyItem.id} size={34} />
              {isLit ? (
                <CheckCircle2 className="w-4 h-4 text-[#16A34A] fill-white absolute -top-1 -left-1" />
              ) : (
                <Lock className="w-3.5 h-3.5 text-[#94A3B8] absolute -top-1 -left-1" />
              )}
            </div>
            <span
              className={`text-[11px] md:text-xs font-extrabold ${
                isLit ? 'text-[#1E293B]' : 'text-[#64748B]'
              }`}
            >
              {keyItem.label}
            </span>
          </div>
        );
      })}
    </div>
  );

  if (phase === 'completed') {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Progress Complete Bar */}
        <section className="rafiq-card p-5 space-y-3">
          <div className="flex items-center justify-between text-sm font-extrabold">
            <span className="text-[#1E293B]">🔺 {SHAPES_ISLAND_STORY.title}</span>
            <span className="text-[#166534] tabular-nums">١٠٠٪ مكتمل</span>
          </div>
          <div className="w-full h-3.5 bg-[#E2E8F0] rounded-full overflow-hidden">
            <div className="h-full bg-[#4CAF50] rounded-full w-full transition-all duration-300" />
          </div>
          {renderShapeKeysBar(true)}
        </section>

        {/* Magical Gate Opened Celebration */}
        <section className="rafiq-card overflow-hidden border-2 border-[#FDE68A]">
          <div className="relative aspect-[16/9] max-h-[340px] w-full bg-[#EFF6FF]">
            <img
              src={celebrationImg}
              alt="البوابة السحرية مفتوحة في جزيرة الأشكال"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 right-3 px-4 py-1.5 rounded-full bg-[#16A34A] text-white text-xs md:text-sm font-extrabold inline-flex items-center gap-1.5 shadow-sm">
              <Unlock className="w-4 h-4" />
              <span>تم فتح البوابة السحرية!</span>
            </div>
          </div>

          <div className="p-6 md:p-8 text-center space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl md:text-3xl font-extrabold text-[#1E293B] text-balance">
                مبارك يا بطل الأشكال! 🌟
              </h2>
              <p className="text-base md:text-lg font-medium text-[#475569] max-w-xl mx-auto leading-relaxed">
                لقد ساعدت رفيق في فتح البوابة السحرية وتعرّفت على الدائرة والمربع والمثلث والمستطيل!
              </p>
            </div>

            {/* Badge + 20 Stars Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-right">
              <div className="rounded-3xl bg-[#F5F3FF] border-2 border-[#DDD6FE] p-5 flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#8B5CF6] text-white flex items-center justify-center text-2xl shrink-0 shadow-sm">
                  🏅
                </div>
                <div>
                  <div className="text-xs font-extrabold text-[#6D28D9]">وسام جديد مكتسب</div>
                  <div className="text-lg font-extrabold text-[#1E293B]">
                    {SHAPES_ISLAND_STORY.badgeTitle}
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-[#FEFCE8] border-2 border-[#FDE047] p-5 flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#FFC107] text-white flex items-center justify-center text-2xl shrink-0 shadow-sm">
                  ⭐
                </div>
                <div>
                  <div className="text-xs font-extrabold text-[#854D0E]">
                    {finalBonusJustEarned ? 'مكافأة فتح البوابة' : 'مكافأة القصة محفوظة'}
                  </div>
                  <div className="text-lg font-extrabold text-[#1E293B] tabular-nums">
                    +{toArabicDigits(SHAPES_ISLAND_STORY.completionStarsReward)} نجمة
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                playGentleTap(progress.soundEnabled);
                speakArabic(
                  'مبارك يا بطل! فتحت البوابة السحرية في جزيرة الأشكال وحصلت على وسام مستكشف جزيرة الأشكال وعشرين نجمة.',
                  progress.soundEnabled
                );
              }}
              className="min-h-[48px] px-6 py-2.5 rounded-full bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D70B8] text-sm font-extrabold inline-flex items-center gap-2 transition-colors"
            >
              <Volume2 className="w-5 h-5" />
              <span>استمع للتهنئة</span>
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              <button
                type="button"
                onClick={handleReplay}
                className="min-h-[58px] px-6 py-3.5 rounded-full bg-[#4A90E2] hover:bg-[#3B7FD0] text-white text-base md:text-lg font-extrabold inline-flex items-center justify-center gap-2 rafiq-button-shadow transition-transform active:scale-[0.98]"
              >
                <RotateCcw className="w-5 h-5" />
                <span>إعادة المغامرة</span>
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
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Header + Progress Bar + 4 Shape Keys */}
      <section className="rafiq-card p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] flex items-center justify-center text-2xl shrink-0">
              🔺
            </div>
            <div>
              <h2 className="text-lg md:text-xl font-extrabold text-[#1E293B] text-balance">
                {SHAPES_ISLAND_STORY.title}
              </h2>
              <p className="text-xs md:text-sm font-semibold text-[#64748B]">
                {currentScene.title}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onSwitchStory && (
              <button
                type="button"
                onClick={onSwitchStory}
                className="min-h-[36px] px-3 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#475569] text-xs font-extrabold transition-colors"
              >
                تبديل القصة
              </button>
            )}
            {alreadyCompletedBefore && (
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

        {/* Calm Progress Bar */}
        <div className="space-y-1.5">
          <div className="w-full h-3.5 bg-[#E2E8F0] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#4CAF50] rounded-full transition-all duration-300"
              style={{ width: `${Math.max(10, progressPercent)}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs font-bold text-[#64748B] tabular-nums">
            <span>مفاتيح البوابة السحرية ({toArabicDigits(unlockedShapes.length)} / ٤)</span>
            <span>{toArabicDigits(progressPercent)}٪</span>
          </div>
        </div>

        {/* 4 Gate Shape Keys Progress */}
        {renderShapeKeysBar(false)}
      </section>

      {/* Pixar-Style Animated Scene Frame */}
      <section
        className="rafiq-card overflow-hidden border-2"
        style={{ borderColor: currentScene.borderColor }}
      >
        <div className="relative aspect-[16/9] max-h-[340px] w-full bg-[#EFF6FF] overflow-hidden">
          <img
            src={getSceneImage()}
            alt={currentScene.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out scale-[1.01]"
          />

          {/* Top Scene Badge */}
          <div className="absolute top-3 right-3">
            <span
              className="px-3.5 py-1.5 rounded-full text-xs md:text-sm font-extrabold text-white shadow-sm inline-flex items-center gap-1.5"
              style={{ backgroundColor: currentScene.accentColor }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{currentScene.badgeLabel}</span>
            </span>
          </div>

          {/* Listen Button */}
          <button
            type="button"
            onClick={() => {
              playGentleTap(progress.soundEnabled);
              speakArabic(currentScene.narrationText, progress.soundEnabled);
            }}
            aria-label="استمع لقصة المشهد"
            className="absolute top-3 left-3 min-h-[44px] px-4 rounded-full bg-white/95 hover:bg-white text-[#1E293B] border border-[#E2E8F0] shadow-sm inline-flex items-center gap-1.5 text-xs md:text-sm font-extrabold transition-colors"
          >
            <Volume2 className="w-4 h-4 text-[#4A90E2]" />
            <span>استمع</span>
          </button>

          {/* Calm Glowing Target Shape Spotlight for Discovery Scenes */}
          {currentScene.kind === 'shape-challenge' && currentScene.targetShape && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="rounded-3xl bg-white/92 backdrop-blur-sm border-2 border-[#FDE68A] p-4 md:p-5 shadow-[0_12px_36px_rgba(255,193,7,0.35)] flex flex-col items-center gap-1.5">
                <ShapeIllustration shapeId={currentScene.targetShape} size={96} withExample />
                <span className="text-xs font-extrabold text-[#1E293B]">
                  {isSceneSolved
                    ? `تم فتح مفتاح ${
                        SHAPES_ISLAND_STORY.shapeKeys.find((k) => k.id === currentScene.targetShape)
                          ?.label
                      }!`
                    : 'تعرّف على هذا الشكل المضيء'}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Calm Narration Card */}
        <div
          className="p-5 md:p-6 space-y-4 border-t"
          style={{ backgroundColor: currentScene.softBg, borderColor: currentScene.borderColor }}
        >
          <div className="flex items-start justify-between gap-4">
            <p className="text-base md:text-xl font-bold text-[#1E293B] leading-relaxed whitespace-pre-line">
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

          {currentScene.kind === 'intro' && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={handleStartAdventure}
                className="min-h-[58px] px-10 py-3.5 rounded-full bg-[#4A90E2] hover:bg-[#3B7FD0] text-white text-lg md:text-xl font-extrabold inline-flex items-center gap-2.5 rafiq-button-shadow transition-transform active:scale-[0.98]"
              >
                <Sparkles className="w-5 h-5" />
                <span>{currentScene.ctaLabel ?? 'ابدأ المغامرة'}</span>
                <ArrowLeft className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Interactive Large Shape Choice Challenge */}
      {currentScene.kind === 'shape-challenge' && currentScene.choices && (
        <section className="rafiq-card p-5 md:p-7 space-y-5 border-2 border-[#BFDBFE]">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-xl md:text-2xl font-extrabold text-[#1E293B] leading-snug">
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

          {/* 3 Large Tactile Visual Shape Options */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {currentScene.choices.map((choice) => {
              const isCorrect = choice.id === currentScene.targetShape;
              const isChosenCorrect = isSceneSolved && isCorrect;
              const isWrong = wrongChoiceIds.includes(choice.id);

              return (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => handleSelectShapeChoice(choice.id)}
                  disabled={isSceneSolved}
                  className={`rounded-3xl border-2 p-5 min-h-[144px] flex flex-col items-center justify-center gap-3 text-center transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A90E2] ${
                    isChosenCorrect
                      ? 'bg-[#DCFCE7] border-[#4CAF50] text-[#14532D] shadow-sm'
                      : isWrong
                      ? 'bg-[#FFF7ED] border-[#FDBA74] text-[#9A3412]'
                      : isSceneSolved
                      ? 'bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B] opacity-70'
                      : 'bg-white hover:bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#93C5FD] text-[#1E293B] active:scale-[0.98]'
                  }`}
                >
                  <ShapeIllustration shapeId={choice.id} size={64} />
                  <div className="flex items-center gap-1.5">
                    <span className="text-lg font-extrabold">{choice.label}</span>
                    {isChosenCorrect && <CheckCircle2 className="w-5 h-5 text-[#16A34A]" />}
                  </div>
                </button>
              );
            })}
          </div>

          {selectedChoiceId && !isSceneSolved && (
            <div className="rounded-2xl bg-[#FFF7ED] border border-[#FED7AA] px-4 py-3.5 text-sm md:text-base font-bold text-[#9A3412] flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 shrink-0 text-[#F59E0B]" />
                <span>محاولة لطيفة! انظر إلى الشكل المضيء في الأعلى واختر مثله بهدوء 💙</span>
              </div>
              <SpeakButton
                text="محاولة لطيفة! انظر إلى الشكل المضيء في الأعلى واختر مثله بهدوء"
                lang="ar"
                enabled={progress.soundEnabled}
                ariaLabel="استمع لرسالة التشجيع"
              />
            </div>
          )}

          {isSceneSolved && (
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
                    {sceneIndex + 1 < totalScenes
                      ? 'التالي'
                      : 'افتح البوابة السحرية واستلم المكافأة 🏅'}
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
