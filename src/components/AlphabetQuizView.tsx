import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, RotateCcw, Sparkles, Star, Volume2 } from 'lucide-react';
import { AlphabetQuizQuestion } from '../data/alphabetData';
import { toArabicDigits } from '../data/learningData';
import { RafiqMascotPose } from './RafiqMascotPose';
import { LetterTracingCanvas } from './LetterTracingCanvas';
import {
  playGentleTap,
  playSuccessChime,
  playTryAgainNote,
  speakLocalArabic,
  speakLocalEnglish,
} from '../utils/audio';
import { SpeakButton } from './SpeakButton';

interface AlphabetQuizViewProps {
  title: string;
  questions: AlphabetQuizQuestion[];
  soundEnabled: boolean;
  speechRate?: number;
  solvedQuestionIds: string[];
  onSolveQuestion: (questionId: string, starsReward: number) => boolean;
  onFinishQuiz?: () => void;
}

export const AlphabetQuizView: React.FC<AlphabetQuizViewProps> = ({
  title,
  questions,
  soundEnabled,
  speechRate,
  solvedQuestionIds,
  onSolveQuestion,
  onFinishQuiz,
}) => {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [isCorrectInRun, setIsCorrectInRun] = useState(false);
  const [wrongOptionIds, setWrongOptionIds] = useState<string[]>([]);
  const [justEarnedNewStars, setJustEarnedNewStars] = useState(false);
  const [finished, setFinished] = useState(false);

  const currentQuestion = questions[questionIndex];

  useEffect(() => {
    setQuestionIndex(0);
    setIsCorrectInRun(false);
    setWrongOptionIds([]);
    setJustEarnedNewStars(false);
    setFinished(false);
  }, [questions]);

  useEffect(() => {
    setIsCorrectInRun(false);
    setWrongOptionIds([]);
    setJustEarnedNewStars(false);
  }, [questionIndex]);

  if (!currentQuestion) return null;

  const speakTargetAudio = (text: string) => {
    if (currentQuestion.language === 'en') {
      speakLocalEnglish(text, soundEnabled, { rate: speechRate ?? 0.84 });
    } else {
      speakLocalArabic(text, soundEnabled, { rate: speechRate ?? 0.8 });
    }
  };

  const handleOptionClick = (optionId: string) => {
    if (isCorrectInRun) return;

    if (optionId === currentQuestion.correctId) {
      playSuccessChime(soundEnabled);
      const awarded = onSolveQuestion(currentQuestion.id, currentQuestion.starsReward);
      setIsCorrectInRun(true);
      setJustEarnedNewStars(awarded);
      setWrongOptionIds([]);
    } else {
      playTryAgainNote(soundEnabled);
      setWrongOptionIds((prev) => (prev.includes(optionId) ? prev : [...prev, optionId]));
    }
  };

  const handleTraceQuestionCompleted = () => {
    if (isCorrectInRun) return;
    const awarded = onSolveQuestion(currentQuestion.id, currentQuestion.starsReward);
    setIsCorrectInRun(true);
    setJustEarnedNewStars(awarded);
  };

  const handleNext = () => {
    playGentleTap(soundEnabled);
    if (questionIndex + 1 < questions.length) {
      setQuestionIndex((i) => i + 1);
    } else {
      setFinished(true);
      onFinishQuiz?.();
    }
  };

  const handleRestartQuiz = () => {
    playGentleTap(soundEnabled);
    setQuestionIndex(0);
    setIsCorrectInRun(false);
    setWrongOptionIds([]);
    setJustEarnedNewStars(false);
    setFinished(false);
  };

  if (finished) {
    return (
      <section className="rafiq-card p-6 md:p-8 text-center space-y-5 border-2 border-[#86EFAC]">
        <RafiqMascotPose pose="celebrating" size={112} className="mx-auto" />
        <div className="space-y-1.5">
          <h3 className="text-2xl font-extrabold text-[#1E293B]">
            أحسنت! إجابة رائعة! 🌟
          </h3>
          <p className="text-base font-medium text-[#475569]">
            لقد أنهيت جميع أسئلة «{title}» بنجاح وهدوء.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRestartQuiz}
          className="min-h-[52px] px-7 py-3 rounded-full bg-[#4A90E2] hover:bg-[#3B7FD0] text-white text-base font-extrabold inline-flex items-center gap-2 rafiq-button-shadow"
        >
          <RotateCcw className="w-5 h-5" />
          <span>إعادة التمرين</span>
        </button>
      </section>
    );
  }

  const alreadyRewardedBefore = solvedQuestionIds.includes(currentQuestion.id);

  return (
    <section className="rafiq-card p-5 md:p-7 space-y-5 border-2 border-[#BFDBFE]">
      {/* Quiz Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <RafiqMascotPose
            pose={isCorrectInRun ? 'celebrating' : currentQuestion.type === 'listen' ? 'pointing' : 'thinking'}
            size={64}
            className="shrink-0"
          />
          <div>
            <div className="text-xs font-extrabold text-[#1D70B8] tabular-nums">
              {title} · سؤال {toArabicDigits(questionIndex + 1)} من {toArabicDigits(questions.length)}
            </div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg md:text-xl font-extrabold text-[#1E293B]">
                {currentQuestion.promptArabic}
              </h3>
              <SpeakButton
                text={currentQuestion.promptArabic}
                lang="ar"
                enabled={soundEnabled}
                ariaLabel="استمع للسؤال"
              />
            </div>
          </div>
        </div>

        {alreadyRewardedBefore && (
          <span className="text-xs font-bold text-[#166534] inline-flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4 text-[#4CAF50]" />
            <span>محلول سابقاً</span>
          </span>
        )}
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2.5 bg-[#E2E8F0] rounded-full overflow-hidden">
        <div
          className="h-full bg-[#4CAF50] rounded-full transition-all duration-300"
          style={{
            width: `${Math.round(
              ((questionIndex + (isCorrectInRun ? 1 : 0.3)) / questions.length) * 100
            )}%`,
          }}
        />
      </div>

      {/* Visual Prompt Area (Picture / Audio / Missing Word) */}
      {(currentQuestion.audioText ||
        currentQuestion.visualEmoji ||
        currentQuestion.missingWordPrompt) && (
        <div className="rounded-3xl bg-[#F8FAFC] border border-[#E2E8F0] p-5 flex flex-col sm:flex-row items-center justify-center gap-5 text-center">
          {currentQuestion.visualEmoji && (
            <div className="flex flex-col items-center gap-1.5">
              <div className="w-24 h-24 rounded-3xl bg-white border border-[#E2E8F0] flex items-center justify-center text-6xl shadow-sm">
                {currentQuestion.visualEmoji}
              </div>
              {currentQuestion.visualWord && currentQuestion.type !== 'missing-letter' && (
                <span
                  dir={currentQuestion.language === 'en' ? 'ltr' : 'rtl'}
                  className="text-lg font-extrabold text-[#1E293B]"
                >
                  {currentQuestion.visualWord}
                </span>
              )}
            </div>
          )}

          {currentQuestion.missingWordPrompt && (
            <div
              dir={currentQuestion.language === 'en' ? 'ltr' : 'rtl'}
              className="px-6 py-4 rounded-2xl bg-white border-2 border-[#93C5FD] text-2xl md:text-3xl font-extrabold text-[#1D4ED8] tracking-wide"
            >
              {currentQuestion.missingWordPrompt}
            </div>
          )}

          {currentQuestion.audioText && (
            <button
              type="button"
              onClick={() => speakTargetAudio(currentQuestion.audioText!)}
              className="min-h-[56px] px-6 py-3 rounded-full bg-[#4A90E2] hover:bg-[#3B7FD0] text-white text-base font-extrabold inline-flex items-center gap-2.5 rafiq-button-shadow transition-transform active:scale-[0.98]"
            >
              <Volume2 className="w-5 h-5" />
              <span>
                {currentQuestion.type === 'listen' ? 'اضغط للاستماع' : 'استمع للكلمة'}
              </span>
            </button>
          )}
        </div>
      )}

      {/* Question Body: Trace Canvas OR Large Visual Choice Cards */}
      {currentQuestion.type === 'trace' && currentQuestion.traceGlyph ? (
        <LetterTracingCanvas
          primaryGlyph={currentQuestion.traceGlyph}
          secondaryGlyph={currentQuestion.traceSecondaryGlyph}
          language={currentQuestion.language}
          soundEnabled={soundEnabled}
          isAlreadyCompleted={isCorrectInRun}
          onComplete={handleTraceQuestionCompleted}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {currentQuestion.options.map((opt) => {
            const isCorrect = opt.id === currentQuestion.correctId;
            const isChosenCorrect = isCorrectInRun && isCorrect;
            const isWrong = wrongOptionIds.includes(opt.id);

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleOptionClick(opt.id)}
                disabled={isCorrectInRun}
                className={`min-h-[118px] rounded-3xl border-2 p-4 flex flex-col items-center justify-center gap-1.5 text-center transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A90E2] ${
                  isChosenCorrect
                    ? 'bg-[#DCFCE7] border-[#4CAF50] text-[#14532D] shadow-sm'
                    : isWrong
                    ? 'bg-[#FFF7ED] border-[#FDBA74] text-[#9A3412]'
                    : isCorrectInRun
                    ? 'bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B] opacity-75'
                    : 'bg-white hover:bg-[#F8FAFC] border-[#CBD5E1] hover:border-[#4A90E2] text-[#1E293B] active:scale-[0.98]'
                }`}
              >
                <span
                  dir={currentQuestion.language === 'en' ? 'ltr' : 'rtl'}
                  className="text-4xl md:text-5xl font-extrabold leading-tight"
                >
                  {opt.label}
                </span>
                {opt.sublabel && (
                  <span
                    dir={currentQuestion.language === 'en' ? 'ltr' : 'rtl'}
                    className="text-sm font-bold text-[#64748B]"
                  >
                    {opt.sublabel}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Unlimited Retries Calm Feedback */}
      {wrongOptionIds.length > 0 && !isCorrectInRun && (
        <div className="rounded-2xl bg-[#FFF7ED] border border-[#FED7AA] px-4 py-3.5 text-base font-extrabold text-[#9A3412] flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-[#F59E0B] shrink-0" />
            <span>حاول مرة أخرى يا بطل!</span>
          </div>
          <SpeakButton
            text="حاول مرة أخرى يا بطل"
            lang="ar"
            enabled={soundEnabled}
            ariaLabel="استمع لرسالة التشجيع"
          />
        </div>
      )}

      {/* Correct Answer Celebration + +5 Stars */}
      {isCorrectInRun && (
        <div className="rounded-2xl bg-[#DCFCE7] border border-[#86EFAC] p-4 md:p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[#14532D] text-lg font-extrabold">
              <Sparkles className="w-5 h-5 text-[#16A34A]" />
              <span>أحسنت! إجابة رائعة!</span>
              <SpeakButton
                text="أحسنت! إجابة رائعة"
                lang="ar"
                enabled={soundEnabled}
                ariaLabel="استمع لرسالة التهنئة"
              />
            </div>
            <div className="text-xs md:text-sm font-bold text-[#166534] tabular-nums">
              {justEarnedNewStars ? (
                <span className="inline-flex items-center gap-1">
                  <Star className="w-4 h-4 fill-[#FFC107] text-[#D97706]" />
                  <span>+{toArabicDigits(currentQuestion.starsReward)} نجوم جديدة!</span>
                </span>
              ) : (
                <span>نجوم هذا السؤال محفوظة مسبقاً ⭐</span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="min-h-[52px] px-7 py-2.5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-base font-extrabold inline-flex items-center gap-2 rafiq-green-shadow"
          >
            <span>{questionIndex + 1 < questions.length ? 'السؤال التالي' : 'إنهاء التمرين'}</span>
            <ArrowLeft className="w-5 h-5" />
          </button>
        </div>
      )}
    </section>
  );
};
