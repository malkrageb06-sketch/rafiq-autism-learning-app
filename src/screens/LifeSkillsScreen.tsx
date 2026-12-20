import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  HardDriveDownload,
  Home,
  LayoutGrid,
  RotateCcw,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { LIFE_SKILL_MODULES, LifeSkillActivityCard, LifeSkillModule } from '../data/lifeSkillsData';
import { toArabicDigits } from '../data/learningData';
import { LifeSkillId, ProgressState, ScreenId } from '../types/rafiq';
import { LifeSkillIllustration } from '../components/LifeSkillIllustration';
import { LifeSkillVideoPlayer } from '../components/LifeSkillVideoPlayer';
import { RafiqMascotPose } from '../components/RafiqMascotPose';
import { listSavedLifeSkillVideoIds } from '../utils/offlineStorage';
import { playGentleTap, playSuccessChime, playTryAgainNote, speakArabic } from '../utils/audio';
import { SpeakButton } from '../components/SpeakButton';

interface LifeSkillsScreenProps {
  progress: ProgressState;
  onToggleSound: () => void;
  onCompleteSkill: (skillId: LifeSkillId, starsReward: number) => boolean;
  onNavigate: (screen: ScreenId) => void;
}

type ModuleMode = 'steps' | 'activity';

export const LifeSkillsScreen: React.FC<LifeSkillsScreenProps> = ({
  progress,
  onToggleSound,
  onCompleteSkill,
  onNavigate,
}) => {
  const [activeSkillId, setActiveSkillId] = useState<LifeSkillId | null>(null);
  const [mode, setMode] = useState<ModuleMode>('steps');
  const [stepIndex, setStepIndex] = useState(0);
  const [speechRate, setSpeechRate] = useState<number>(0.82); // Calm default pace
  const [savedVideoIds, setSavedVideoIds] = useState<LifeSkillId[]>([]);

  // Interactive sequencing activity state
  const [placedCardIds, setPlacedCardIds] = useState<string[]>([]);
  const [hasCheckedWrong, setHasCheckedWrong] = useState(false);
  const [isActivitySolved, setIsActivitySolved] = useState(false);
  const [justAwardedStars, setJustAwardedStars] = useState(false);

  const refreshSavedVideos = () => {
    void listSavedLifeSkillVideoIds().then(setSavedVideoIds);
  };

  useEffect(() => {
    refreshSavedVideos();
  }, []);

  const activeModule: LifeSkillModule | null = useMemo(
    () => LIFE_SKILL_MODULES.find((m) => m.id === activeSkillId) ?? null,
    [activeSkillId]
  );

  const openSkillModule = (skillId: LifeSkillId) => {
    playGentleTap(progress.soundEnabled);
    setActiveSkillId(skillId);
    setMode('steps');
    setStepIndex(0);
    setPlacedCardIds([]);
    setHasCheckedWrong(false);
    setIsActivitySolved(false);
    setJustAwardedStars(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backToSkillsOverview = () => {
    playGentleTap(progress.soundEnabled);
    setActiveSkillId(null);
    setMode('steps');
    setStepIndex(0);
    setPlacedCardIds([]);
    setHasCheckedWrong(false);
    setIsActivitySolved(false);
    setJustAwardedStars(false);
    refreshSavedVideos();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetActivityState = () => {
    playGentleTap(progress.soundEnabled);
    setPlacedCardIds([]);
    setHasCheckedWrong(false);
    setIsActivitySolved(false);
    setJustAwardedStars(false);
  };

  const handleRestartModule = () => {
    playGentleTap(progress.soundEnabled);
    setMode('steps');
    setStepIndex(0);
    setPlacedCardIds([]);
    setHasCheckedWrong(false);
    setIsActivitySolved(false);
    setJustAwardedStars(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ===========================================================================
  // VIEW 1: THREE SKILLS OVERVIEW SCREEN
  // ===========================================================================
  if (!activeModule) {
    const completedSkillsMap = progress.lifeSkills?.completedSkills ?? {};
    const completedCount = LIFE_SKILL_MODULES.filter((m) => completedSkillsMap[m.id]).length;

    return (
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Top Welcome & Adjustable Audio Header */}
        <section className="rafiq-card p-6 md:p-8 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex items-center gap-4 text-right">
              <RafiqMascotPose pose="welcome" size={92} className="shrink-0" />
              <div className="space-y-1.5">
                <div className="text-xs md:text-sm font-bold text-[#1D70B8]">
                  التدريب العملي والاعتماد على النفس · {toArabicDigits(completedCount)} /{' '}
                  {toArabicDigits(LIFE_SKILL_MODULES.length)} مكتملة
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-[#1E293B]">
                  🌟 مهارات الحياة اليومية
                </h2>
                <p className="text-sm md:text-base font-medium text-[#475569] max-w-2xl">
                  تعلّم خطوة بخطوة مع رفيق من خلال مقاطع هادئة وبطاقات مصورة واضحة، ثم رتّب الخطوات
                  لتحصل على ١٠ نجوم ووسام المهارة.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="min-h-[48px] px-5 py-2.5 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#1E293B] text-sm font-extrabold inline-flex items-center justify-center gap-2 shrink-0 transition-colors"
            >
              <Home className="w-4 h-4" />
              <span>العودة إلى الرئيسية</span>
            </button>
          </div>

          {/* Adjustable Audio Controls Bar */}
          <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onToggleSound}
                className={`min-h-[44px] px-4 rounded-full border text-sm font-extrabold inline-flex items-center gap-2 transition-colors ${
                  progress.soundEnabled
                    ? 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1D70B8]'
                    : 'bg-white border-[#CBD5E1] text-[#64748B]'
                }`}
              >
                {progress.soundEnabled ? (
                  <Volume2 className="w-4 h-4" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
                <span>{progress.soundEnabled ? 'الصوت مُفعّل' : 'الصوت مكتوم'}</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs md:text-sm font-bold text-[#475569]">سرعة الشرح الصوتي:</span>
              <div className="flex items-center gap-1 p-1 rounded-xl bg-white border border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => {
                    playGentleTap(progress.soundEnabled);
                    setSpeechRate(0.82);
                  }}
                  className={`min-h-[36px] px-3 rounded-lg text-xs font-extrabold transition-colors ${
                    speechRate < 0.9
                      ? 'bg-[#4A90E2] text-white'
                      : 'text-[#64748B] hover:text-[#1E293B]'
                  }`}
                >
                  هادئ وبطيء
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playGentleTap(progress.soundEnabled);
                    setSpeechRate(0.98);
                  }}
                  className={`min-h-[36px] px-3 rounded-lg text-xs font-extrabold transition-colors ${
                    speechRate >= 0.9
                      ? 'bg-[#4A90E2] text-white'
                      : 'text-[#64748B] hover:text-[#1E293B]'
                  }`}
                >
                  عادي
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Three Daily Living Skill Cards */}
        <section aria-label="وحدات مهارات الحياة اليومية" className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {LIFE_SKILL_MODULES.map((skill) => {
            const isDone = Boolean(completedSkillsMap[skill.id]);
            const hasOfflineVideo = savedVideoIds.includes(skill.id);

            return (
              <div
                key={skill.id}
                style={{ backgroundColor: skill.softBg, borderColor: skill.borderColor }}
                className="rounded-3xl border-2 p-6 flex flex-col justify-between gap-5 shadow-[0_8px_24px_rgba(30,41,59,0.05)]"
              >
                <div className="space-y-4">
                  {/* Quiet Metadata Header */}
                  <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                    <span className="text-[#475569]">
                      {skill.numberLabel} · {toArabicDigits(skill.steps.length)} خطوات
                    </span>
                    {isDone ? (
                      <span className="inline-flex items-center gap-1 text-[#166534]">
                        <CheckCircle2 className="w-4 h-4 text-[#4CAF50]" />
                        <span>مكتملة</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[#854D0E] tabular-nums">
                        <Star className="w-4 h-4 fill-[#FFC107] text-[#D97706]" />
                        <span>+{toArabicDigits(skill.starsReward)} نجوم</span>
                      </span>
                    )}
                  </div>

                  {/* Illustration Preview */}
                  <div className="rounded-2xl bg-white/95 border border-[#E2E8F0] p-4 flex items-center justify-center">
                    <LifeSkillIllustration visualKey={skill.steps[0].visualKey} size={150} />
                  </div>

                  {/* Title & Subtitle */}
                  <div className="space-y-1.5 text-right">
                    <h3 className="text-xl font-extrabold text-[#1E293B]">
                      {skill.emoji} {skill.title}
                    </h3>
                    <p className="text-sm font-medium text-[#475569] leading-relaxed">
                      {skill.subtitle}
                    </p>
                  </div>

                  {/* Reward & Offline Video Status */}
                  <div className="space-y-1.5 text-xs font-bold text-[#475569] pt-1">
                    <div className="flex items-center gap-1.5 text-[#854D0E]">
                      <Award className="w-4 h-4 text-[#D97706] shrink-0" />
                      <span>الوسام: {skill.badgeTitle}</span>
                    </div>
                    {hasOfflineVideo && (
                      <div className="flex items-center gap-1.5 text-[#166534]">
                        <HardDriveDownload className="w-4 h-4 shrink-0" />
                        <span>ملف الفيديو محفوظ للعمل بدون إنترنت</span>
                      </div>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openSkillModule(skill.id)}
                  className="min-h-[54px] w-full px-6 py-3 rounded-full bg-[#4A90E2] hover:bg-[#3B7FD0] text-white text-base font-extrabold inline-flex items-center justify-center gap-2 rafiq-button-shadow transition-transform active:scale-[0.98]"
                >
                  <span>{isDone ? 'مراجعة المهارة' : 'ابدأ التعلم'}</span>
                  <ArrowLeft className="w-5 h-5" />
                </button>
              </div>
            );
          })}
        </section>
      </div>
    );
  }

  // ===========================================================================
  // VIEW 2: ACTIVE SKILL MODULE (VIDEO + STEP CARDS + INTERACTIVE ACTIVITY)
  // ===========================================================================
  const steps = activeModule.steps;
  const totalSteps = steps.length;
  const currentStep = steps[stepIndex];
  const isCompletedBefore = Boolean(progress.lifeSkills?.completedSkills?.[activeModule.id]);

  const progressPercent =
    mode === 'activity'
      ? isActivitySolved
        ? 100
        : 90
      : Math.round(((stepIndex + 1) / (totalSteps + 1)) * 100);

  const cardById = new Map<string, LifeSkillActivityCard>(
    activeModule.activityCards.map((c) => [c.id, c])
  );
  const availableCardIds = activeModule.initialShuffledOrder.filter(
    (id) => !placedCardIds.includes(id)
  );

  const handlePlaceCard = (cardId: string) => {
    if (isActivitySolved) return;
    if (placedCardIds.includes(cardId) || placedCardIds.length >= activeModule.activityCards.length) {
      return;
    }
    playGentleTap(progress.soundEnabled);
    setHasCheckedWrong(false);
    setPlacedCardIds((prev) => [...prev, cardId]);
  };

  const handleRemovePlacedCard = (cardId: string) => {
    if (isActivitySolved) return;
    playGentleTap(progress.soundEnabled);
    setHasCheckedWrong(false);
    setPlacedCardIds((prev) => prev.filter((id) => id !== cardId));
  };

  const handleCheckActivityOrder = () => {
    if (placedCardIds.length < activeModule.activityCards.length) return;

    const isAllCorrect = placedCardIds.every((id, idx) => {
      const card = cardById.get(id);
      return card?.correctOrder === idx + 1;
    });

    if (isAllCorrect) {
      playSuccessChime(progress.soundEnabled);
      const awarded = onCompleteSkill(activeModule.id, activeModule.starsReward);
      setJustAwardedStars(awarded);
      setIsActivitySolved(true);
      setHasCheckedWrong(false);
      speakArabic(activeModule.activitySuccessMessage, progress.soundEnabled, {
        rate: speechRate,
      });
    } else {
      playTryAgainNote(progress.soundEnabled);
      setHasCheckedWrong(true);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Top Progress & Mode Switcher Header */}
      <section className="rafiq-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0 border"
              style={{
                backgroundColor: activeModule.softBg,
                borderColor: activeModule.borderColor,
              }}
            >
              {activeModule.emoji}
            </div>
            <div className="min-w-0">
              <h2 className="text-lg md:text-xl font-extrabold text-[#1E293B] truncate">
                {activeModule.title}
              </h2>
              <div className="text-xs md:text-sm font-bold text-[#64748B]">
                {mode === 'steps'
                  ? `الخطوة ${toArabicDigits(stepIndex + 1)} من ${toArabicDigits(totalSteps)} · ${currentStep.title}`
                  : activeModule.activityTitle}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isCompletedBefore && (
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#166534]">
                <CheckCircle2 className="w-4 h-4 text-[#4CAF50]" />
                <span>مهارة مكتملة</span>
              </span>
            )}

            <button
              type="button"
              onClick={backToSkillsOverview}
              className="min-h-[40px] px-4 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#1E293B] text-xs md:text-sm font-extrabold inline-flex items-center gap-1.5 transition-colors"
            >
              <LayoutGrid className="w-4 h-4" />
              <span>كل المهارات</span>
            </button>
          </div>
        </div>

        {/* Calm Progress Bar + Segmented Mode Switcher */}
        <div className="space-y-3">
          <div className="w-full h-3.5 bg-[#E2E8F0] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#4CAF50] rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F1F5F9]">
              <button
                type="button"
                onClick={() => {
                  playGentleTap(progress.soundEnabled);
                  setMode('steps');
                }}
                className={`min-h-[40px] px-4 rounded-lg text-xs md:text-sm font-extrabold transition-colors ${
                  mode === 'steps'
                    ? 'bg-white text-[#1E293B] shadow-sm'
                    : 'text-[#64748B] hover:text-[#1E293B]'
                }`}
              >
                ١. الفيديو والخطوات
              </button>
              <button
                type="button"
                onClick={() => {
                  playGentleTap(progress.soundEnabled);
                  setMode('activity');
                }}
                className={`min-h-[40px] px-4 rounded-lg text-xs md:text-sm font-extrabold transition-colors ${
                  mode === 'activity'
                    ? 'bg-white text-[#1E293B] shadow-sm'
                    : 'text-[#64748B] hover:text-[#1E293B]'
                }`}
              >
                ٢. النشاط التفاعلي
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleSound}
                aria-label={progress.soundEnabled ? 'كتم الصوت' : 'تفعيل الصوت'}
                className="min-h-[40px] px-3 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold text-[#475569] inline-flex items-center gap-1.5"
              >
                {progress.soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-[#4A90E2]" />
                ) : (
                  <VolumeX className="w-4 h-4 text-[#94A3B8]" />
                )}
                <span>{progress.soundEnabled ? 'الصوت يعمل' : 'صامت'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* MODE A: VIDEO + STEP-BY-STEP VISUAL CARDS                             */}
      {/* ===================================================================== */}
      {mode === 'steps' && (
        <>
          <LifeSkillVideoPlayer
            module={activeModule}
            currentStep={currentStep}
            soundEnabled={progress.soundEnabled}
            speechRate={speechRate}
            onVideoSavedChange={refreshSavedVideos}
          />

          {/* Direct Step Dots (Allow repeating/revisiting any step calmly) */}
          <div className="grid grid-cols-4 gap-2.5" role="tablist" aria-label="خطوات المهارة">
            {steps.map((step, idx) => {
              const isActive = idx === stepIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    playGentleTap(progress.soundEnabled);
                    setStepIndex(idx);
                  }}
                  className={`min-h-[52px] rounded-2xl border-2 px-2 py-2 flex flex-col items-center justify-center gap-0.5 text-center transition-colors ${
                    isActive
                      ? 'bg-[#EFF6FF] border-[#4A90E2] text-[#1D70B8]'
                      : 'bg-white border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <span className="text-sm font-extrabold tabular-nums">
                    خطوة {toArabicDigits(step.stepNumber)}
                  </span>
                  <span className="text-[11px] font-semibold truncate max-w-full hidden sm:inline">
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Large Illustrated Instruction Card */}
          <section
            className="rafiq-card p-6 md:p-8 border-2 space-y-5"
            style={{ backgroundColor: activeModule.softBg, borderColor: activeModule.borderColor }}
          >
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="rounded-3xl bg-white border border-[#E2E8F0] p-5 shadow-sm shrink-0">
                <LifeSkillIllustration visualKey={currentStep.visualKey} size={184} />
              </div>

              <div className="flex-1 space-y-3 text-right">
                <div className="text-xs md:text-sm font-extrabold text-[#1D70B8] tabular-nums">
                  الخطوة {toArabicDigits(currentStep.stepNumber)} من {toArabicDigits(totalSteps)}
                </div>

                <h3 className="text-2xl md:text-3xl font-extrabold text-[#1E293B] text-balance">
                  {currentStep.title}
                </h3>

                <p className="text-base md:text-lg font-bold text-[#334155] leading-relaxed">
                  {currentStep.description}
                </p>

                <div className="rounded-2xl bg-white/90 border border-[#E2E8F0] px-4 py-3 text-sm font-semibold text-[#475569] flex items-center justify-between gap-2.5">
                  <span>💡 نصيحة رفيق: {currentStep.calmTip}</span>
                  <SpeakButton
                    text={`نصيحة رفيق: ${currentStep.calmTip}`}
                    lang="ar"
                    enabled={progress.soundEnabled}
                    rate={speechRate}
                    ariaLabel="استمع لنصيحة رفيق"
                  />
                </div>

                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      playGentleTap(progress.soundEnabled);
                      speakArabic(currentStep.narrationText, progress.soundEnabled, {
                        rate: speechRate,
                      });
                    }}
                    className="min-h-[48px] px-6 py-2.5 rounded-full bg-white hover:bg-[#F8FAFC] border border-[#CBD5E1] text-[#1D70B8] text-sm md:text-base font-extrabold inline-flex items-center gap-2 shadow-sm transition-colors"
                  >
                    <Volume2 className="w-5 h-5" />
                    <span>استمع لشرح هذه الخطوة</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Bottom Previous / Next Navigation */}
          <section className="flex items-center justify-between gap-4 pt-1">
            <button
              type="button"
              onClick={() => {
                if (stepIndex === 0) return;
                playGentleTap(progress.soundEnabled);
                setStepIndex((i) => Math.max(0, i - 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              disabled={stepIndex === 0}
              className={`min-h-[54px] px-6 py-3 rounded-full text-base font-extrabold inline-flex items-center gap-2 transition-colors ${
                stepIndex === 0
                  ? 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed'
                  : 'bg-white hover:bg-[#F8FAFC] border border-[#CBD5E1] text-[#1E293B]'
              }`}
            >
              <ArrowRight className="w-5 h-5" />
              <span>السابق</span>
            </button>

            {stepIndex + 1 < totalSteps ? (
              <button
                type="button"
                onClick={() => {
                  playGentleTap(progress.soundEnabled);
                  setStepIndex((i) => Math.min(totalSteps - 1, i + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="min-h-[54px] px-8 py-3 rounded-full bg-[#4A90E2] hover:bg-[#3B7FD0] text-white text-base md:text-lg font-extrabold inline-flex items-center gap-2 rafiq-button-shadow transition-transform active:scale-[0.98]"
              >
                <span>التالي</span>
                <ArrowLeft className="w-5 h-5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  playGentleTap(progress.soundEnabled);
                  setMode('activity');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="min-h-[54px] px-8 py-3 rounded-full bg-[#4CAF50] hover:bg-[#43A047] text-white text-base md:text-lg font-extrabold inline-flex items-center gap-2 rafiq-green-shadow transition-transform active:scale-[0.98]"
              >
                <span>انتقل إلى النشاط التفاعلي</span>
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
          </section>
        </>
      )}

      {/* ===================================================================== */}
      {/* MODE B: INTERACTIVE STEP-SEQUENCING ACTIVITY + REWARDS                */}
      {/* ===================================================================== */}
      {mode === 'activity' && (
        <div className="space-y-5">
          {!isActivitySolved ? (
            <section className="rafiq-card p-5 md:p-7 space-y-6">
              {/* Instruction Header */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1 text-right">
                  <div className="text-xs font-extrabold text-[#1D70B8]">
                    نشاط تفاعلي بدون وقت محدد · محاولات غير محدودة
                  </div>
                  <h3 className="text-xl md:text-2xl font-extrabold text-[#1E293B]">
                    {activeModule.activityInstruction}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    playGentleTap(progress.soundEnabled);
                    speakArabic(activeModule.activityInstruction, progress.soundEnabled, {
                      rate: speechRate,
                    });
                  }}
                  aria-label="استمع لتعليمات النشاط"
                  className="min-h-[48px] px-4 rounded-full bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#BFDBFE] text-[#1D70B8] text-sm font-extrabold inline-flex items-center gap-2 shrink-0"
                >
                  <Volume2 className="w-5 h-5" />
                  <span>استمع</span>
                </button>
              </div>

              {/* 4 Numbered Target Order Slots */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-sm font-extrabold text-[#334155]">
                  <span>الترتيب الذي اخترته (اضغط على البطاقة لإعادتها):</span>
                  <span className="tabular-nums text-[#4A90E2]">
                    {toArabicDigits(placedCardIds.length)} / {toArabicDigits(4)}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                  {[0, 1, 2, 3].map((slotIdx) => {
                    const placedId = placedCardIds[slotIdx];
                    const placedCard = placedId ? cardById.get(placedId) : undefined;
                    const isSlotCorrectAfterCheck =
                      hasCheckedWrong && placedCard?.correctOrder === slotIdx + 1;
                    const isSlotWrongAfterCheck =
                      hasCheckedWrong && placedCard && placedCard.correctOrder !== slotIdx + 1;

                    return (
                      <div
                        key={slotIdx}
                        className={`min-h-[168px] rounded-3xl border-2 p-3 flex flex-col items-center justify-center text-center gap-2 transition-colors ${
                          placedCard
                            ? isSlotCorrectAfterCheck
                              ? 'bg-[#DCFCE7] border-[#4CAF50]'
                              : isSlotWrongAfterCheck
                              ? 'bg-[#FFF7ED] border-[#F59E0B]'
                              : 'bg-white border-[#4A90E2]'
                            : 'bg-[#F8FAFC] border-dashed border-[#CBD5E1]'
                        }`}
                      >
                        <div className="text-xs font-extrabold text-[#475569] tabular-nums">
                          الخطوة {toArabicDigits(slotIdx + 1)}
                        </div>

                        {placedCard ? (
                          <button
                            type="button"
                            onClick={() => handleRemovePlacedCard(placedCard.id)}
                            className="w-full flex flex-col items-center gap-2 focus-visible:outline-2 focus-visible:outline-[#4A90E2]"
                          >
                            <LifeSkillIllustration visualKey={placedCard.visualKey} size={96} />
                            <span className="text-xs md:text-sm font-extrabold text-[#1E293B] leading-snug">
                              {placedCard.title}
                            </span>
                            <span className="text-[11px] font-bold text-[#64748B]">
                              اضغط للإزالة
                            </span>
                          </button>
                        ) : (
                          <span className="text-xs font-semibold text-[#94A3B8]">
                            اختر البطاقة من الأسفل
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Friendly Hint on Retry */}
              {hasCheckedWrong && (
                <div className="rounded-2xl bg-[#FFF7ED] border border-[#FED7AA] px-4 py-3.5 text-sm md:text-base font-bold text-[#9A3412] flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5">
                    <Sparkles className="w-5 h-5 text-[#F59E0B] shrink-0" />
                    <span>
                      محاولة رائعة! البطاقات الخضراء في مكانها الصحيح. اضغط على البطاقات البرتقالية
                      لإعادة ترتيبها بهدوء 💙
                    </span>
                  </div>
                  <SpeakButton
                    text="محاولة رائعة! البطاقات الخضراء في مكانها الصحيح. اضغط على البطاقات البرتقالية لإعادة ترتيبها بهدوء"
                    lang="ar"
                    enabled={progress.soundEnabled}
                    rate={speechRate}
                    ariaLabel="استمع لرسالة التشجيع"
                  />
                </div>
              )}

              {/* Available Illustrated Cards Tray */}
              <div className="space-y-2.5">
                <div className="text-sm font-extrabold text-[#334155]">
                  البطاقات المتاحة (اضغط على البطاقة بالترتيب الصحيح):
                </div>

                {availableCardIds.length === 0 ? (
                  <div className="rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] p-4 text-center text-sm font-bold text-[#1D70B8]">
                    وضعت جميع البطاقات! اضغط على «تحقق من الترتيب» بالأسفل ✨
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5">
                    {availableCardIds.map((cardId) => {
                      const card = cardById.get(cardId);
                      if (!card) return null;

                      return (
                        <button
                          key={card.id}
                          type="button"
                          onClick={() => handlePlaceCard(card.id)}
                          className="min-h-[164px] rounded-3xl border-2 border-[#CBD5E1] hover:border-[#4A90E2] bg-white hover:bg-[#F8FAFC] p-4 flex flex-col items-center justify-center gap-2.5 text-center shadow-sm transition-transform active:scale-[0.98]"
                        >
                          <LifeSkillIllustration visualKey={card.visualKey} size={102} />
                          <span className="text-sm md:text-base font-extrabold text-[#1E293B]">
                            {card.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Activity Control Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E2E8F0]">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      playGentleTap(progress.soundEnabled);
                      setMode('steps');
                    }}
                    className="min-h-[50px] px-5 py-2.5 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#1E293B] text-sm font-extrabold inline-flex items-center gap-2"
                  >
                    <ArrowRight className="w-4 h-4" />
                    <span>مراجعة الخطوات</span>
                  </button>

                  <button
                    type="button"
                    onClick={resetActivityState}
                    className="min-h-[50px] px-5 py-2.5 rounded-full bg-white hover:bg-[#F8FAFC] border border-[#CBD5E1] text-[#475569] text-sm font-extrabold inline-flex items-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>إعادة الترتيب</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleCheckActivityOrder}
                  disabled={placedCardIds.length < activeModule.activityCards.length}
                  className={`min-h-[54px] px-8 py-3 rounded-full text-base md:text-lg font-extrabold inline-flex items-center gap-2 transition-all ${
                    placedCardIds.length < activeModule.activityCards.length
                      ? 'bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
                      : 'bg-[#4CAF50] hover:bg-[#43A047] text-white rafiq-green-shadow active:scale-[0.98]'
                  }`}
                >
                  <CheckCircle2 className="w-5 h-5" />
                  <span>تحقق من الترتيب</span>
                </button>
              </div>
            </section>
          ) : (
            /* Celebration & Badge Reward Card */
            <section className="rafiq-card p-6 md:p-8 text-center space-y-6 border-2 border-[#86EFAC]">
              <div className="flex flex-col items-center gap-3">
                <RafiqMascotPose pose="celebrating" size={118} />

                <div className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#166534]">
                  <CheckCircle2 className="w-5 h-5 text-[#4CAF50]" />
                  <span>أتممت المهارة بنجاح!</span>
                </div>

                <h3 className="text-2xl md:text-3xl font-extrabold text-[#1E293B] text-balance">
                  {activeModule.activitySuccessMessage}
                </h3>
              </div>

              {/* 10 Stars + Completion Badge Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto text-right">
                <div className="rounded-3xl bg-[#FEFCE8] border-2 border-[#FDE047] p-5 flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#FFC107] text-white flex items-center justify-center text-2xl shrink-0 shadow-sm">
                    ⭐
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-[#854D0E]">
                      {justAwardedStars ? 'مكافأة إتمام المهارة' : 'مكافأة المهارة محفوظة'}
                    </div>
                    <div className="text-xl font-extrabold text-[#1E293B] tabular-nums">
                      +{toArabicDigits(activeModule.starsReward)} نجوم
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl bg-[#EFF6FF] border-2 border-[#BFDBFE] p-5 flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#4A90E2] text-white flex items-center justify-center text-2xl shrink-0 shadow-sm">
                    🏅
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-[#1D4ED8]">وسام المهارة</div>
                    <div className="text-lg font-extrabold text-[#1E293B]">
                      {activeModule.badgeTitle}
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  playGentleTap(progress.soundEnabled);
                  speakArabic(
                    `${activeModule.activitySuccessMessage} حصلت على عشر نجوم و${activeModule.badgeTitle}.`,
                    progress.soundEnabled,
                    { rate: speechRate }
                  );
                }}
                className="min-h-[48px] px-6 py-2.5 rounded-full bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D70B8] text-sm font-extrabold inline-flex items-center gap-2 transition-colors"
              >
                <Volume2 className="w-5 h-5" />
                <span>استمع للتهنئة</span>
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleRestartModule}
                  className="min-h-[54px] px-5 py-3 rounded-full bg-[#4A90E2] hover:bg-[#3B7FD0] text-white text-base font-extrabold inline-flex items-center justify-center gap-2 rafiq-button-shadow"
                >
                  <RotateCcw className="w-5 h-5" />
                  <span>إعادة المهارة</span>
                </button>

                <button
                  type="button"
                  onClick={backToSkillsOverview}
                  className="min-h-[54px] px-5 py-3 rounded-full bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D70B8] text-base font-extrabold inline-flex items-center justify-center gap-2"
                >
                  <LayoutGrid className="w-5 h-5" />
                  <span>مهارات الحياة اليومية</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="min-h-[54px] px-5 py-3 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#1E293B] text-base font-extrabold inline-flex items-center justify-center gap-2"
                >
                  <Home className="w-5 h-5" />
                  <span>العودة إلى الرئيسية</span>
                </button>
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};
