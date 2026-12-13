import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Home,
  Lock,
  Sparkles,
  Star,
  Unlock,
} from 'lucide-react';
import {
  ProgressState,
  ScreenId,
  WordBuildingDifficulty,
  WordBuildingGameMode,
} from '../types/rafiq';
import {
  ARABIC_BUILD_WORDS,
  ENGLISH_BUILD_WORDS,
  LISTEN_BUILD_WORDS,
  SCRAMBLED_LEVEL_CONFIGS,
  SCRAMBLED_WORDS_BY_LEVEL,
  WORD_BUILDING_GAMES,
  WordBuildingItem,
} from '../data/wordBuildingData';
import { toArabicDigits } from '../data/learningData';
import { RafiqMascotPose } from '../components/RafiqMascotPose';
import { WordBuilderWorkspace } from '../components/WordBuilderWorkspace';
import { playGentleTap } from '../utils/audio';

interface WordBuildingScreenProps {
  progress: ProgressState;
  onCompleteWord: (
    mode: WordBuildingGameMode,
    wordId: string,
    starsReward: number,
    difficulty?: WordBuildingDifficulty
  ) => boolean;
  onNavigate: (screen: ScreenId) => void;
}

export const WordBuildingScreen: React.FC<WordBuildingScreenProps> = ({
  progress,
  onCompleteWord,
  onNavigate,
}) => {
  const [activeGame, setActiveGame] = useState<WordBuildingGameMode | null>(null);
  const [scrambledDifficulty, setScrambledDifficulty] =
    useState<WordBuildingDifficulty>('easy');
  const [wordIndex, setWordIndex] = useState(0);

  const wb = progress.wordBuilding;
  const completedArabicIds = wb?.completedArabicWordIds ?? [];
  const completedScrambledIds = wb?.completedScrambledWordIds ?? [];
  const completedListenIds = wb?.completedListenWordIds ?? [];
  const completedEnglishIds = wb?.completedEnglishWordIds ?? [];
  const unlockedLevels = wb?.unlockedScrambledLevels ?? ['easy'];
  const completedLevels = wb?.completedScrambledLevels ?? [];
  const correctCount = wb?.correctAnswersCount ?? 0;

  const totalArabicTarget =
    ARABIC_BUILD_WORDS.length +
    SCRAMBLED_WORDS_BY_LEVEL.easy.length +
    SCRAMBLED_WORDS_BY_LEVEL.medium.length +
    SCRAMBLED_WORDS_BY_LEVEL.advanced.length +
    LISTEN_BUILD_WORDS.length;

  const arabicDoneCount =
    completedArabicIds.length +
    completedScrambledIds.length +
    completedListenIds.length;
  const englishDoneCount = completedEnglishIds.length;
  const totalEnglishTarget = ENGLISH_BUILD_WORDS.length;

  const currentWords: WordBuildingItem[] = useMemo(() => {
    if (activeGame === 'arabic-build') return ARABIC_BUILD_WORDS;
    if (activeGame === 'scrambled') return SCRAMBLED_WORDS_BY_LEVEL[scrambledDifficulty];
    if (activeGame === 'listen-build') return LISTEN_BUILD_WORDS;
    if (activeGame === 'english-build') return ENGLISH_BUILD_WORDS;
    return [];
  }, [activeGame, scrambledDifficulty]);

  const activeCompletedList: string[] = useMemo(() => {
    if (activeGame === 'arabic-build') return completedArabicIds;
    if (activeGame === 'scrambled') return completedScrambledIds;
    if (activeGame === 'listen-build') return completedListenIds;
    if (activeGame === 'english-build') return completedEnglishIds;
    return [];
  }, [
    activeGame,
    completedArabicIds,
    completedEnglishIds,
    completedListenIds,
    completedScrambledIds,
  ]);

  const currentGameMeta = WORD_BUILDING_GAMES.find((g) => g.id === activeGame) ?? null;

  const openGame = (gameId: WordBuildingGameMode) => {
    playGentleTap(progress.soundEnabled);
    setActiveGame(gameId);
    setWordIndex(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // =========================================================================
  // ACTIVE GAME PLAY VIEW
  // =========================================================================
  if (activeGame && currentGameMeta && currentWords.length > 0) {
    const safeIndex = Math.min(wordIndex, currentWords.length - 1);
    const activeWord = currentWords[safeIndex];
    const doneInCurrentList = currentWords.filter((w) =>
      activeCompletedList.includes(w.id)
    ).length;
    const allInCurrentListDone = doneInCurrentList === currentWords.length;

    const currentLevelIdx = SCRAMBLED_LEVEL_CONFIGS.findIndex(
      (l) => l.id === scrambledDifficulty
    );
    const nextLevelConfig =
      currentLevelIdx >= 0 && currentLevelIdx + 1 < SCRAMBLED_LEVEL_CONFIGS.length
        ? SCRAMBLED_LEVEL_CONFIGS[currentLevelIdx + 1]
        : null;

    return (
      <div className="max-w-4xl mx-auto space-y-5">
        {/* Top Game Navigation Bar */}
        <section className="rafiq-card p-4 md:p-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              playGentleTap(progress.soundEnabled);
              setActiveGame(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="min-h-[44px] px-4 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#1E293B] text-sm font-extrabold inline-flex items-center gap-2"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة إلى الألعاب</span>
          </button>

          <div className="flex items-center gap-2 text-right">
            <span className="text-xl" aria-hidden="true">
              {currentGameMeta.emoji}
            </span>
            <h2 className="text-lg md:text-xl font-extrabold text-[#1E293B]">
              {currentGameMeta.title}
            </h2>
          </div>

          <div className="text-xs md:text-sm font-extrabold text-[#475569] tabular-nums">
            {toArabicDigits(doneInCurrentList)} / {toArabicDigits(currentWords.length)} كلمات مكتملة
          </div>
        </section>

        {/* Scrambled Letters Difficulty Level Selector (Game 2 Only) */}
        {activeGame === 'scrambled' && (
          <section className="rafiq-card p-4 md:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm md:text-base font-extrabold text-[#1E293B]">
                مستويات الصعوبة التدريجية
              </h3>
              <span className="text-xs font-bold text-[#64748B]">
                تُفتح المستويات تدريجياً بعد إتمام كل مستوى
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {SCRAMBLED_LEVEL_CONFIGS.map((lvl) => {
                const isUnlocked = unlockedLevels.includes(lvl.id);
                const isLevelDone = completedLevels.includes(lvl.id);
                const isSelected = scrambledDifficulty === lvl.id;
                const lvlWords = SCRAMBLED_WORDS_BY_LEVEL[lvl.id];
                const lvlSolved = lvlWords.filter((w) =>
                  completedScrambledIds.includes(w.id)
                ).length;

                return (
                  <button
                    key={lvl.id}
                    type="button"
                    disabled={!isUnlocked}
                    onClick={() => {
                      if (!isUnlocked) return;
                      playGentleTap(progress.soundEnabled);
                      setScrambledDifficulty(lvl.id);
                      setWordIndex(0);
                    }}
                    style={{
                      backgroundColor: isSelected
                        ? lvl.softBg
                        : isUnlocked
                        ? '#FFFFFF'
                        : '#F8FAFC',
                      borderColor: isSelected
                        ? lvl.accentColor
                        : isUnlocked
                        ? lvl.borderColor
                        : '#E2E8F0',
                    }}
                    className={`rounded-2xl border-2 p-3.5 text-right space-y-1.5 transition-all ${
                      isUnlocked
                        ? 'hover:-translate-y-0.5 cursor-pointer'
                        : 'opacity-70 cursor-not-allowed'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="text-sm font-extrabold"
                        style={{ color: isUnlocked ? lvl.accentColor : '#64748B' }}
                      >
                        {lvl.title}
                      </span>
                      {isLevelDone ? (
                        <CheckCircle2 className="w-4 h-4 text-[#4CAF50]" />
                      ) : isUnlocked ? (
                        <Unlock className="w-4 h-4 text-[#4A90E2]" />
                      ) : (
                        <Lock className="w-4 h-4 text-[#94A3B8]" />
                      )}
                    </div>

                    <div className="text-xs font-bold text-[#475569]">
                      {lvl.letterRangeLabel} · {toArabicDigits(lvlSolved)}/{toArabicDigits(lvlWords.length)}
                    </div>

                    {!isUnlocked && (
                      <div className="text-[11px] font-semibold text-[#64748B]">
                        {lvl.unlockRequirementText}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Word Switcher Strip */}
        <section className="rafiq-card p-3.5 md:p-4 flex items-center gap-2 overflow-x-auto">
          {currentWords.map((w, idx) => {
            const isCurrent = idx === safeIndex;
            const isDone = activeCompletedList.includes(w.id);

            return (
              <button
                key={w.id}
                type="button"
                onClick={() => {
                  playGentleTap(progress.soundEnabled);
                  setWordIndex(idx);
                }}
                className={`min-h-[44px] px-3.5 rounded-2xl border-2 text-sm font-extrabold inline-flex items-center gap-1.5 shrink-0 transition-colors ${
                  isCurrent
                    ? 'bg-[#4A90E2] border-[#4A90E2] text-white'
                    : isDone
                    ? 'bg-[#F0FDF4] border-[#86EFAC] text-[#166534]'
                    : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#475569] hover:bg-[#F1F5F9]'
                }`}
              >
                {activeGame !== 'listen-build' && (
                  <span aria-hidden="true">{w.emoji}</span>
                )}
                <span className="tabular-nums">كلمة {toArabicDigits(idx + 1)}</span>
                {isDone && (
                  <CheckCircle2
                    className={`w-4 h-4 ${isCurrent ? 'text-white' : 'text-[#4CAF50]'}`}
                  />
                )}
              </button>
            );
          })}
        </section>

        {/* Interactive Word Builder Workspace */}
        <WordBuilderWorkspace
          item={activeWord}
          listenOnlyMode={activeGame === 'listen-build'}
          soundEnabled={progress.soundEnabled}
          isAlreadyCompleted={activeCompletedList.includes(activeWord.id)}
          hasNextWord={safeIndex + 1 < currentWords.length}
          onWordSolved={(wordId) =>
            onCompleteWord(
              activeGame,
              wordId,
              5,
              activeGame === 'scrambled' ? scrambledDifficulty : undefined
            )
          }
          onNextWord={() => {
            if (safeIndex + 1 < currentWords.length) {
              setWordIndex(safeIndex + 1);
            }
          }}
        />

        {/* Level / Game Completion Celebration Card */}
        {allInCurrentListDone && (
          <section className="rafiq-card p-6 border-2 border-[#86EFAC] bg-[#F0FDF4] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <RafiqMascotPose pose="celebrating" size={78} className="shrink-0" />
              <div className="space-y-1 text-right">
                <h3 className="text-xl font-extrabold text-[#166534]">
                  {activeGame === 'scrambled'
                    ? `رائع! أكملت ${
                        SCRAMBLED_LEVEL_CONFIGS.find((l) => l.id === scrambledDifficulty)?.title
                      } بنجاح!`
                    : `بطل! أنهيت جميع كلمات "${currentGameMeta.shortTitle}"!`}
                </h3>
                <p className="text-sm font-bold text-[#15803D]">
                  {activeGame === 'scrambled' && nextLevelConfig
                    ? `تم فتح ${nextLevelConfig.title} (${nextLevelConfig.letterRangeLabel})! يمكنك الانتقال إليه الآن.`
                    : 'يمكنك مراجعة أي كلمة في الأعلى أو اختيار لعبة أخرى من ألعاب تكوين الكلمات.'}
                </p>
              </div>
            </div>

            {activeGame === 'scrambled' && nextLevelConfig ? (
              <button
                type="button"
                onClick={() => {
                  playGentleTap(progress.soundEnabled);
                  setScrambledDifficulty(nextLevelConfig.id);
                  setWordIndex(0);
                }}
                className="min-h-[50px] px-6 py-2.5 rounded-full bg-[#4CAF50] hover:bg-[#43A047] text-white text-sm md:text-base font-extrabold shrink-0 rafiq-green-shadow"
              >
                انتقل إلى {nextLevelConfig.title}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  playGentleTap(progress.soundEnabled);
                  setActiveGame(null);
                }}
                className="min-h-[50px] px-6 py-2.5 rounded-full bg-[#4A90E2] hover:bg-[#3B7FD0] text-white text-sm md:text-base font-extrabold shrink-0 rafiq-button-shadow"
              >
                اختر لعبة أخرى
              </button>
            )}
          </section>
        )}
      </div>
    );
  }

  // =========================================================================
  // MAIN SECTION HUB: 4 WORD-BUILDING GAMES + PROGRESS OVERVIEW
  // =========================================================================
  const scrambledCurrentLevelLabel = unlockedLevels.includes('advanced')
    ? 'المتقدم'
    : unlockedLevels.includes('medium')
    ? 'المتوسط'
    : 'السهل';

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header & Progress Card */}
      <section className="rafiq-card p-6 md:p-8 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-center gap-4 text-right">
            <RafiqMascotPose pose="welcome" size={88} className="shrink-0" />
            <div className="space-y-1.5">
              <div className="text-xs md:text-sm font-extrabold text-[#1D70B8]">
                تعلّم هادئ دون مؤقت · +٥ نجوم لكل كلمة جديدة
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-[#1E293B]">
                🧩 تكوين الكلمات والكلمات المبعثرة
              </h2>
              <p className="text-sm md:text-base font-medium text-[#475569]">
                ركّب الحروف بالضغط أو السحب لتكوين كلمات عربية وإنجليزية ممتعة مع رفيق.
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

        {/* Local Progress Summary Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] p-4 text-center space-y-1">
            <div className="text-xs font-bold text-[#1D70B8]">تقدم الكلمات العربية</div>
            <div className="text-xl md:text-2xl font-extrabold text-[#1E293B] tabular-nums">
              {toArabicDigits(arabicDoneCount)} / {toArabicDigits(totalArabicTarget)}
            </div>
          </div>

          <div className="rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] p-4 text-center space-y-1">
            <div className="text-xs font-bold text-[#B45309]">تقدم الكلمات الإنجليزية</div>
            <div className="text-xl md:text-2xl font-extrabold text-[#1E293B] tabular-nums">
              {toArabicDigits(englishDoneCount)} / {toArabicDigits(totalEnglishTarget)}
            </div>
          </div>

          <div className="rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] p-4 text-center space-y-1">
            <div className="text-xs font-bold text-[#166534]">المستوى المفتوح حالياً</div>
            <div className="text-xl md:text-2xl font-extrabold text-[#1E293B]">
              {scrambledCurrentLevelLabel}
            </div>
          </div>

          <div className="rounded-2xl bg-[#F5F3FF] border border-[#DDD6FE] p-4 text-center space-y-1">
            <div className="text-xs font-bold text-[#6D28D9]">الإجابات الصحيحة</div>
            <div className="text-xl md:text-2xl font-extrabold text-[#1E293B] tabular-nums">
              {toArabicDigits(correctCount)}
            </div>
          </div>
        </div>
      </section>

      {/* 4 INTERACTIVE GAME CARDS */}
      <section aria-label="ألعاب تكوين الكلمات" className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {WORD_BUILDING_GAMES.map((game, index) => {
          const doneCount =
            game.id === 'arabic-build'
              ? completedArabicIds.length
              : game.id === 'scrambled'
              ? completedScrambledIds.length
              : game.id === 'listen-build'
              ? completedListenIds.length
              : completedEnglishIds.length;

          const totalCount =
            game.id === 'arabic-build'
              ? ARABIC_BUILD_WORDS.length
              : game.id === 'scrambled'
              ? SCRAMBLED_WORDS_BY_LEVEL.easy.length +
                SCRAMBLED_WORDS_BY_LEVEL.medium.length +
                SCRAMBLED_WORDS_BY_LEVEL.advanced.length
              : game.id === 'listen-build'
              ? LISTEN_BUILD_WORDS.length
              : ENGLISH_BUILD_WORDS.length;

          const isGameComplete = doneCount >= totalCount;

          return (
            <button
              key={game.id}
              type="button"
              onClick={() => openGame(game.id)}
              style={{ backgroundColor: game.softBg, borderColor: game.borderColor }}
              className="group text-right rounded-3xl border-2 p-6 flex flex-col justify-between gap-5 shadow-[0_8px_24px_rgba(30,41,59,0.05)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <div className="flex items-start justify-between gap-3 w-full">
                <div className="flex items-center gap-3.5">
                  <div className="w-16 h-16 rounded-2xl bg-white border border-[#E2E8F0] flex items-center justify-center text-4xl shadow-sm shrink-0">
                    {game.emoji}
                  </div>
                  <div className="space-y-1">
                    <div
                      className="text-xs font-extrabold tabular-nums"
                      style={{ color: game.accentColor }}
                    >
                      اللعبة {toArabicDigits(index + 1)} · {game.shortTitle}
                    </div>
                    <h3 className="text-xl md:text-2xl font-extrabold text-[#1E293B]">
                      {game.title}
                    </h3>
                  </div>
                </div>

                {isGameComplete && (
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#166534]">
                    <CheckCircle2 className="w-5 h-5 text-[#4CAF50]" />
                    <span>مكتمل</span>
                  </span>
                )}
              </div>

              <p className="text-sm md:text-base font-medium text-[#475569]">
                {game.subtitle}
              </p>

              <div className="flex items-center justify-between w-full pt-1">
                <span className="text-xs md:text-sm font-extrabold text-[#854D0E] inline-flex items-center gap-1.5 tabular-nums">
                  <Star className="w-4 h-4 fill-[#FFC107] text-[#D97706]" />
                  <span>
                    {toArabicDigits(doneCount)} / {toArabicDigits(totalCount)} مكتمل
                  </span>
                </span>

                <span
                  className="px-5 py-2 rounded-full text-white text-sm font-extrabold"
                  style={{ backgroundColor: game.accentColor }}
                >
                  ابدأ اللعب
                </span>
              </div>
            </button>
          );
        })}
      </section>

      {/* Word-Building Badges Preview */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          className={`rafiq-card p-5 flex items-center gap-4 border-2 ${
            arabicDoneCount >= 10 ? 'border-[#86EFAC] bg-[#F0FDF4]' : 'border-[#E2E8F0]'
          }`}
        >
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
              arabicDoneCount >= 10 ? 'bg-[#4CAF50] text-white' : 'bg-[#F1F5F9] text-[#94A3B8]'
            }`}
          >
            <Award className="w-7 h-7" />
          </div>
          <div className="space-y-0.5">
            <h4 className="text-base md:text-lg font-extrabold text-[#1E293B]">
              وسام بطل تكوين الكلمات العربية
            </h4>
            <p className="text-xs md:text-sm font-medium text-[#475569] tabular-nums">
              {arabicDoneCount >= 10
                ? 'مكتسب! كوّنت ١٠ كلمات عربية بنجاح 🌟'
                : `أكمل ١٠ كلمات عربية للفتح (${toArabicDigits(arabicDoneCount)} / ١٠)`}
            </p>
          </div>
        </div>

        <div
          className={`rafiq-card p-5 flex items-center gap-4 border-2 ${
            englishDoneCount >= 5 ? 'border-[#FDE047] bg-[#FEFCE8]' : 'border-[#E2E8F0]'
          }`}
        >
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
              englishDoneCount >= 5 ? 'bg-[#FFC107] text-white' : 'bg-[#F1F5F9] text-[#94A3B8]'
            }`}
          >
            <Sparkles className="w-7 h-7" />
          </div>
          <div className="space-y-0.5">
            <h4 className="text-base md:text-lg font-extrabold text-[#1E293B]">
              وسام مستكشف الكلمات الإنجليزية
            </h4>
            <p className="text-xs md:text-sm font-medium text-[#475569] tabular-nums">
              {englishDoneCount >= 5
                ? 'مكتسب! كوّنت ٥ كلمات إنجليزية أو أكثر بنجاح 🌟'
                : `أكمل ٥ كلمات إنجليزية للفتح (${toArabicDigits(englishDoneCount)} / ٥)`}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
