import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  Lightbulb,
  RotateCcw,
  Star,
  Volume2,
} from 'lucide-react';
import {
  getScrambledTiles,
  LetterTileItem,
  WordBuildingItem,
} from '../data/wordBuildingData';
import { toArabicDigits } from '../data/learningData';
import { RafiqMascotPose, RafiqPose } from './RafiqMascotPose';
import {
  playGentleTap,
  playSuccessChime,
  playTryAgainNote,
  speakLocalArabic,
  speakLocalEnglish,
} from '../utils/audio';
import { SpeakButton } from './SpeakButton';

interface WordBuilderWorkspaceProps {
  item: WordBuildingItem;
  listenOnlyMode?: boolean;
  soundEnabled: boolean;
  isAlreadyCompleted: boolean;
  hasNextWord: boolean;
  nextButtonLabel?: string;
  onWordSolved: (wordId: string) => boolean;
  onNextWord?: () => void;
}

interface DragState {
  tile: LetterTileItem;
  sourceSlotIndex: number | null;
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
  isDragging: boolean;
}

export const WordBuilderWorkspace: React.FC<WordBuilderWorkspaceProps> = ({
  item,
  listenOnlyMode = false,
  soundEnabled,
  isAlreadyCompleted,
  hasNextWord,
  nextButtonLabel = 'الكلمة التالية',
  onWordSolved,
  onNextWord,
}) => {
  const targetChars = useMemo(() => Array.from(item.word), [item.word]);
  const scrambledTiles = useMemo(
    () => getScrambledTiles(item.word, item.id),
    [item.word, item.id]
  );

  const [slots, setSlots] = useState<(LetterTileItem | null)[]>(() =>
    Array.from({ length: targetChars.length }, () => null)
  );
  const [status, setStatus] = useState<'idle' | 'correct' | 'try-again'>('idle');
  const [awardedStarsThisRun, setAwardedStarsThisRun] = useState<boolean | null>(null);
  const [showHintText, setShowHintText] = useState(false);
  const [visualClueRevealed, setVisualClueRevealed] = useState(!listenOnlyMode);
  const [dragState, setDragState] = useState<DragState | null>(null);
  const [hoveredSlotIndex, setHoveredSlotIndex] = useState<number | null>(null);

  const dragStateRef = useRef<DragState | null>(null);
  const slotsRef = useRef(slots);
  slotsRef.current = slots;

  const pronounceWord = useCallback(
    (rate?: number) => {
      if (item.language === 'en') {
        speakLocalEnglish(item.word, soundEnabled, { rate: rate ?? 0.84 });
      } else {
        speakLocalArabic(item.word, soundEnabled, { rate: rate ?? 0.8 });
      }
    },
    [item.language, item.word, soundEnabled]
  );

  // Reset local workspace whenever active word changes
  useEffect(() => {
    setSlots(Array.from({ length: targetChars.length }, () => null));
    setStatus('idle');
    setAwardedStarsThisRun(null);
    setShowHintText(false);
    setVisualClueRevealed(!listenOnlyMode);
    setDragState(null);
    setHoveredSlotIndex(null);
    dragStateRef.current = null;
  }, [item.id, targetChars.length, listenOnlyMode]);

  const placedTileIds = useMemo(
    () => new Set(slots.filter((s): s is LetterTileItem => s !== null).map((s) => s.tileId)),
    [slots]
  );

  const availableTiles = useMemo(
    () => scrambledTiles.filter((t) => !placedTileIds.has(t.tileId)),
    [scrambledTiles, placedTileIds]
  );

  const evaluateSlots = useCallback(
    (nextSlots: (LetterTileItem | null)[]) => {
      if (nextSlots.some((s) => s === null)) {
        setStatus('idle');
        return;
      }

      const assembled = nextSlots.map((s) => s!.char).join('');
      if (assembled === item.word) {
        setStatus('correct');
        playSuccessChime(soundEnabled);
        const newlyAwarded = onWordSolved(item.id);
        setAwardedStarsThisRun(newlyAwarded);
        window.setTimeout(() => {
          pronounceWord();
        }, 280);
      } else {
        setStatus('try-again');
        playTryAgainNote(soundEnabled);
      }
    },
    [item.id, item.word, onWordSolved, pronounceWord, soundEnabled]
  );

  const handlePlaceTileInSlot = useCallback(
    (tile: LetterTileItem, targetSlotIdx: number, sourceSlotIdx: number | null) => {
      if (status === 'correct') return;

      const current = [...slotsRef.current];
      const existingAtTarget = current[targetSlotIdx];

      if (sourceSlotIdx !== null) {
        if (sourceSlotIdx === targetSlotIdx) return;
        current[targetSlotIdx] = tile;
        current[sourceSlotIdx] = existingAtTarget;
      } else {
        current[targetSlotIdx] = tile;
      }

      playGentleTap(soundEnabled);
      setSlots(current);
      evaluateSlots(current);
    },
    [evaluateSlots, soundEnabled, status]
  );

  const handleTapAvailableTile = useCallback(
    (tile: LetterTileItem) => {
      if (status === 'correct') return;
      const firstEmpty = slotsRef.current.findIndex((s) => s === null);
      if (firstEmpty === -1) return;
      handlePlaceTileInSlot(tile, firstEmpty, null);
    },
    [handlePlaceTileInSlot, status]
  );

  const handleRemoveFromSlot = useCallback(
    (slotIdx: number) => {
      if (status === 'correct') return;
      const current = [...slotsRef.current];
      if (!current[slotIdx]) return;
      current[slotIdx] = null;
      playGentleTap(soundEnabled);
      setSlots(current);
      setStatus('idle');
    },
    [soundEnabled, status]
  );

  const handleReset = () => {
    playGentleTap(soundEnabled);
    setSlots(Array.from({ length: targetChars.length }, () => null));
    setStatus('idle');
  };

  const handleHint = () => {
    if (status === 'correct') return;
    playGentleTap(soundEnabled);
    setShowHintText(true);
    if (listenOnlyMode) {
      setVisualClueRevealed(true);
    }

    // Find the first slot that is either empty or has an incorrect character
    const current = [...slotsRef.current];
    const targetIdx = current.findIndex((tile, idx) => !tile || tile.char !== targetChars[idx]);
    if (targetIdx === -1) return;

    const neededChar = targetChars[targetIdx];

    // Prefer an unused tile from bank matching neededChar
    const usedIds = new Set(
      current.filter((t): t is LetterTileItem => t !== null).map((t) => t.tileId)
    );
    let candidate = scrambledTiles.find((t) => !usedIds.has(t.tileId) && t.char === neededChar);

    if (candidate) {
      current[targetIdx] = candidate;
    } else {
      // Otherwise swap from another incorrectly placed slot
      const otherIdx = current.findIndex(
        (tile, idx) =>
          idx !== targetIdx && tile !== null && tile.char === neededChar && tile.char !== targetChars[idx]
      );
      if (otherIdx !== -1) {
        candidate = current[otherIdx]!;
        const displaced = current[targetIdx];
        current[targetIdx] = candidate;
        current[otherIdx] = displaced;
      }
    }

    setSlots(current);
    evaluateSlots(current);
  };

  // Unified Pointer Drag-and-Drop + Tap Handler (supports both mobile touch & desktop mouse)
  useEffect(() => {
    const findHoveredSlot = (clientX: number, clientY: number): number | null => {
      const elements = document.elementsFromPoint(clientX, clientY);
      for (const el of elements) {
        const attr = (el as HTMLElement).getAttribute?.('data-word-slot-index');
        if (attr !== null && attr !== undefined) {
          const parsed = Number(attr);
          if (!Number.isNaN(parsed)) return parsed;
        }
      }
      return null;
    };

    const handlePointerMove = (e: PointerEvent) => {
      const active = dragStateRef.current;
      if (!active) return;

      const dx = e.clientX - active.startX;
      const dy = e.clientY - active.startY;
      const movedEnough = active.isDragging || Math.hypot(dx, dy) > 8;

      const updated: DragState = {
        ...active,
        currentX: e.clientX,
        currentY: e.clientY,
        isDragging: movedEnough,
      };
      dragStateRef.current = updated;
      setDragState(updated);

      if (movedEnough) {
        setHoveredSlotIndex(findHoveredSlot(e.clientX, e.clientY));
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      const active = dragStateRef.current;
      if (!active) return;

      dragStateRef.current = null;
      setDragState(null);
      setHoveredSlotIndex(null);

      if (active.isDragging) {
        const dropSlotIdx = findHoveredSlot(e.clientX, e.clientY);
        if (dropSlotIdx !== null) {
          handlePlaceTileInSlot(active.tile, dropSlotIdx, active.sourceSlotIndex);
        } else if (active.sourceSlotIndex !== null) {
          handleRemoveFromSlot(active.sourceSlotIndex);
        }
      } else {
        // Treat as a clean tap
        if (active.sourceSlotIndex !== null) {
          handleRemoveFromSlot(active.sourceSlotIndex);
        } else {
          handleTapAvailableTile(active.tile);
        }
      }
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [handlePlaceTileInSlot, handleRemoveFromSlot, handleTapAvailableTile]);

  const startTilePointer = (
    e: React.PointerEvent,
    tile: LetterTileItem,
    sourceSlotIndex: number | null
  ) => {
    if (status === 'correct') return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    const initial: DragState = {
      tile,
      sourceSlotIndex,
      startX: e.clientX,
      startY: e.clientY,
      currentX: e.clientX,
      currentY: e.clientY,
      isDragging: false,
    };
    dragStateRef.current = initial;
    setDragState(initial);
  };

  const rafiqPose: RafiqPose =
    status === 'correct' ? 'celebrating' : status === 'try-again' ? 'thinking' : 'teaching';

  return (
    <div className="space-y-6">
      {/* Main Word Visual & Audio Prompt Stage */}
      <section
        className="rafiq-card p-6 md:p-8 border-2 space-y-6"
        style={{
          backgroundColor: item.softBg,
          borderColor: item.borderColor,
        }}
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Illustration or Listen Stage */}
          <div className="flex-1 flex flex-col items-center text-center gap-4 w-full">
            {visualClueRevealed ? (
              <div
                className="w-36 h-36 sm:w-44 sm:h-44 rounded-3xl bg-white border-2 flex items-center justify-center shadow-sm transition-transform duration-300"
                style={{ borderColor: item.borderColor }}
              >
                <span className="text-7xl sm:text-8xl leading-none select-none" aria-hidden="true">
                  {item.emoji}
                </span>
              </div>
            ) : (
              <div
                className="w-36 h-36 sm:w-44 sm:h-44 rounded-3xl bg-white border-2 flex flex-col items-center justify-center gap-2 shadow-sm px-4"
                style={{ borderColor: item.borderColor }}
              >
                <Volume2 className="w-14 h-14 text-[#7C3AED]" />
                <span className="text-sm font-extrabold text-[#475569]">
                  استمع للكلمة ثم كوّن حروفها
                </span>
              </div>
            )}

            <div className="space-y-1">
              <p className="text-sm md:text-base font-extrabold text-[#475569]">
                {listenOnlyMode && !visualClueRevealed
                  ? 'اضغط على زر الاستماع لسماع الكلمة بوضوح'
                  : item.language === 'en'
                  ? `المعنى بالعربية: ${item.arabicMeaning}`
                  : item.arabicMeaning}
              </p>
              <p className="text-xs font-bold text-[#64748B]">
                عدد الحروف: {toArabicDigits(targetChars.length)} حروف ·{' '}
                {item.language === 'en' ? 'الترتيب من اليسار إلى اليمين' : 'الترتيب من اليمين إلى اليسار'}
              </p>
            </div>

            {/* Audio Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => pronounceWord()}
                className="min-h-[50px] px-6 py-2.5 rounded-full bg-[#4A90E2] hover:bg-[#3B7FD0] text-white text-base font-extrabold inline-flex items-center gap-2 rafiq-button-shadow transition-transform active:scale-[0.98]"
              >
                <Volume2 className="w-5 h-5" />
                <span>{listenOnlyMode ? 'استمع للكلمة' : 'استمع للنطق'}</span>
              </button>

              {listenOnlyMode && (
                <>
                  <button
                    type="button"
                    onClick={() => pronounceWord(0.72)}
                    className="min-h-[50px] px-5 py-2.5 rounded-full bg-white hover:bg-[#F8FAFC] border border-[#CBD5E1] text-[#1E293B] text-sm md:text-base font-extrabold inline-flex items-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4 text-[#7C3AED]" />
                    <span>إعادة الصوت ببطء</span>
                  </button>

                  {!visualClueRevealed && (
                    <button
                      type="button"
                      onClick={() => {
                        playGentleTap(soundEnabled);
                        setVisualClueRevealed(true);
                      }}
                      className="min-h-[50px] px-5 py-2.5 rounded-full bg-[#FEFCE8] hover:bg-[#FEF08A] border border-[#FDE047] text-[#854D0E] text-sm md:text-base font-extrabold inline-flex items-center gap-2"
                    >
                      <Eye className="w-4 h-4" />
                      <span>إظهار الصورة المساعدة</span>
                    </button>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Rafiq Mascot Guide */}
          <div className="w-full md:w-64 rounded-3xl bg-white/95 border border-[#E2E8F0] p-4 flex flex-col items-center text-center gap-2 shrink-0">
            <RafiqMascotPose pose={rafiqPose} size={86} />
            <div className="flex items-center justify-center gap-1.5">
              <p className="text-sm font-extrabold text-[#1E293B]">
                {status === 'correct'
                  ? 'رائع يا بطل! إجابة ممتازة!'
                  : status === 'try-again'
                  ? 'اقتربت كثيراً! جرّب ترتيب الحروف مرة أخرى'
                  : 'اضغط على الحروف أو اسحبها إلى الخانات بالترتيب'}
              </p>
              <SpeakButton
                text={
                  status === 'correct'
                    ? 'رائع يا بطل! إجابة ممتازة'
                    : status === 'try-again'
                    ? 'اقتربت كثيراً! جرّب ترتيب الحروف مرة أخرى'
                    : 'اضغط على الحروف أو اسحبها إلى الخانات بالترتيب'
                }
                lang="ar"
                enabled={soundEnabled}
                ariaLabel="استمع لإرشادات رفيق"
              />
            </div>
            {isAlreadyCompleted && status !== 'correct' && (
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#166534]">
                <CheckCircle2 className="w-4 h-4 text-[#4CAF50]" />
                <span>تم حلها مسبقاً</span>
              </span>
            )}
          </div>
        </div>

        {/* Visual Hint Banner when Hint is used */}
        {showHintText && (
          <div className="rounded-2xl bg-[#FEFCE8] border border-[#FDE047] px-4 py-3 flex items-center justify-between gap-3 text-right">
            <div className="flex items-center gap-3">
              <Lightbulb className="w-5 h-5 text-[#CA8A04] shrink-0" />
              <p className="text-sm md:text-base font-bold text-[#854D0E]">
                تلميح رفيق: {item.hintText}
              </p>
            </div>
            <SpeakButton
              text={`تلميح رفيق: ${item.hintText}`}
              lang="ar"
              enabled={soundEnabled}
              ariaLabel="استمع للتلميح"
            />
          </div>
        )}

        {/* ANSWER SLOTS AREA */}
        <div className="rounded-3xl bg-white border border-[#E2E8F0] p-5 md:p-6 space-y-3">
          <div className="flex items-center justify-between text-xs md:text-sm font-bold text-[#64748B]">
            <span>خانات تكوين الكلمة</span>
            <span>
              {item.language === 'en' ? 'Left to Right (LTR)' : 'من اليمين إلى اليسار'}
            </span>
          </div>

          <div
            dir={item.language === 'en' ? 'ltr' : 'rtl'}
            className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 py-2"
          >
            {slots.map((placedTile, idx) => {
              const isHovered = hoveredSlotIndex === idx;
              const isBeingDraggedFromHere =
                dragState?.isDragging && dragState.sourceSlotIndex === idx;

              return (
                <div
                  key={`slot-${idx}`}
                  data-word-slot-index={idx}
                  onPointerDown={(e) => {
                    if (placedTile && status !== 'correct') {
                      startTilePointer(e, placedTile, idx);
                    }
                  }}
                  role={placedTile ? 'button' : undefined}
                  aria-label={
                    placedTile
                      ? `الحرف ${placedTile.char} في الخانة ${idx + 1}، اضغط للإزالة`
                      : `الخانة الفارغة رقم ${idx + 1}`
                  }
                  className={`relative w-[58px] h-[66px] sm:w-[70px] sm:h-[78px] rounded-2xl border-2 flex items-center justify-center transition-all duration-150 select-none touch-none ${
                    status === 'correct'
                      ? 'bg-[#DCFCE7] border-[#4CAF50] text-[#166534]'
                      : isHovered
                      ? 'bg-[#DBEAFE] border-[#4A90E2] scale-105'
                      : placedTile
                      ? 'bg-[#EFF6FF] border-[#4A90E2] text-[#1E293B] cursor-grab active:cursor-grabbing shadow-sm'
                      : 'bg-[#F8FAFC] border-dashed border-[#94A3B8] text-[#94A3B8]'
                  } ${isBeingDraggedFromHere ? 'opacity-35' : ''}`}
                >
                  {placedTile ? (
                    <span className="text-3xl sm:text-4xl font-extrabold pointer-events-none">
                      {placedTile.char}
                    </span>
                  ) : (
                    <span className="text-sm font-bold pointer-events-none tabular-nums">
                      {item.language === 'en' ? idx + 1 : toArabicDigits(idx + 1)}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Assembled Word Preview once solved */}
          {status === 'correct' && (
            <div className="pt-2 text-center">
              <div
                dir={item.language === 'en' ? 'ltr' : 'rtl'}
                className="inline-block px-6 py-2 rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] text-3xl sm:text-4xl font-extrabold text-[#166534]"
              >
                {item.word}
              </div>
            </div>
          )}
        </div>

        {/* SCRAMBLED LETTER TILES BANK */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs md:text-sm font-bold text-[#475569]">
            <span>الحروف المتاحة (اضغط أو اسحب الحرف إلى الخانة)</span>
            <span className="tabular-nums">
              متبقي {toArabicDigits(availableTiles.length)} حروف
            </span>
          </div>

          <div
            dir={item.language === 'en' ? 'ltr' : 'rtl'}
            className="min-h-[88px] rounded-3xl bg-white/85 border border-[#E2E8F0] p-4 flex flex-wrap items-center justify-center gap-3"
          >
            {availableTiles.length === 0 ? (
              <p className="text-sm font-bold text-[#64748B]">
                تم وضع جميع الحروف في الخانات
              </p>
            ) : (
              availableTiles.map((tile) => {
                const isDraggingThis =
                  dragState?.isDragging && dragState.tile.tileId === tile.tileId;

                return (
                  <button
                    key={tile.tileId}
                    type="button"
                    onPointerDown={(e) => startTilePointer(e, tile, null)}
                    aria-label={`حرف ${tile.char}`}
                    style={{ borderColor: item.borderColor }}
                    className={`w-[62px] h-[64px] sm:w-[72px] sm:h-[74px] rounded-2xl bg-white border-2 text-3xl sm:text-4xl font-extrabold text-[#1E293B] shadow-[0_6px_14px_rgba(30,41,59,0.08)] flex items-center justify-center transition-transform duration-150 hover:-translate-y-0.5 active:scale-95 select-none touch-none cursor-grab active:cursor-grabbing ${
                      isDraggingThis ? 'opacity-30 scale-95' : ''
                    }`}
                  >
                    {tile.char}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* ACTION CONTROLS ROW: HINT + RESET */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleHint}
            disabled={status === 'correct'}
            className={`min-h-[48px] px-5 py-2.5 rounded-full text-sm md:text-base font-extrabold inline-flex items-center gap-2 border transition-colors ${
              status === 'correct'
                ? 'bg-[#F1F5F9] border-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
                : 'bg-[#FEFCE8] hover:bg-[#FEF08A] border-[#FDE047] text-[#854D0E]'
            }`}
          >
            <Lightbulb className="w-5 h-5" />
            <span>تلميح</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            disabled={status === 'correct' || slots.every((s) => s === null)}
            className={`min-h-[48px] px-5 py-2.5 rounded-full text-sm md:text-base font-extrabold inline-flex items-center gap-2 border transition-colors ${
              status === 'correct' || slots.every((s) => s === null)
                ? 'bg-[#F1F5F9] border-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
                : 'bg-white hover:bg-[#F8FAFC] border-[#CBD5E1] text-[#1E293B]'
            }`}
          >
            <RotateCcw className="w-5 h-5" />
            <span>إعادة المحاولة</span>
          </button>
        </div>

        {/* FEEDBACK BANNERS */}
        {status === 'correct' && (
          <div className="rounded-3xl bg-[#F0FDF4] border-2 border-[#86EFAC] p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-right">
              <div className="flex items-center justify-center sm:justify-start gap-2 text-lg md:text-xl font-extrabold text-[#166534]">
                <CheckCircle2 className="w-6 h-6 text-[#4CAF50]" />
                <span>أحسنت يا بطل! لقد كوّنت الكلمة بنجاح!</span>
                <SpeakButton
                  text="أحسنت يا بطل! لقد كوّنت الكلمة بنجاح"
                  lang="ar"
                  enabled={soundEnabled}
                  ariaLabel="استمع لرسالة التهنئة"
                />
              </div>
              <div className="flex items-center justify-center sm:justify-start gap-2 text-sm font-extrabold text-[#854D0E]">
                <Star className="w-4 h-4 fill-[#FFC107] text-[#D97706]" />
                <span>
                  {awardedStarsThisRun
                    ? '+٥ نجوم أضيفت إلى رصيدك!'
                    : 'كلمة مكتملة مسبقاً (بدون تكرار النجوم)'}
                </span>
              </div>
            </div>

            {hasNextWord && onNextWord && (
              <button
                type="button"
                onClick={() => {
                  playGentleTap(soundEnabled);
                  onNextWord();
                }}
                className="min-h-[52px] px-7 py-3 rounded-full bg-[#4CAF50] hover:bg-[#43A047] text-white text-base md:text-lg font-extrabold inline-flex items-center gap-2 rafiq-green-shadow shrink-0"
              >
                <span>{nextButtonLabel}</span>
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
          </div>
        )}

        {status === 'try-again' && (
          <div className="rounded-3xl bg-[#FFFBEB] border-2 border-[#FDE68A] p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-right">
            <div className="flex items-center gap-2">
              <p className="text-base md:text-lg font-extrabold text-[#B45309]">
                محاولة جميلة! هيا نجرب مرة أخرى.
              </p>
              <SpeakButton
                text="محاولة جميلة! هيا نجرب مرة أخرى"
                lang="ar"
                enabled={soundEnabled}
                ariaLabel="استمع لرسالة المحاولة"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleHint}
                className="min-h-[42px] px-4 rounded-full bg-white border border-[#FDE047] text-sm font-extrabold text-[#854D0E]"
              >
                ساعدني بتلميح
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[42px] px-4 rounded-full bg-[#D97706] text-white text-sm font-extrabold"
              >
                مسح وإعادة
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Floating Ghost Tile During Active Touch/Pointer Drag */}
      {dragState?.isDragging && (
        <div
          style={{
            left: dragState.currentX,
            top: dragState.currentY,
            transform: 'translate(-50%, -50%) scale(1.12)',
          }}
          className="fixed z-50 pointer-events-none w-[68px] h-[68px] rounded-2xl bg-[#4A90E2] text-white border-2 border-white shadow-2xl flex items-center justify-center text-3xl font-extrabold"
        >
          {dragState.tile.char}
        </div>
      )}
    </div>
  );
};
