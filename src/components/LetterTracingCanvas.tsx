import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Eraser, Palette, Sparkles } from 'lucide-react';
import { RafiqMascotPose } from './RafiqMascotPose';
import { playGentleTap, playSuccessChime, playTryAgainNote } from '../utils/audio';

interface LetterTracingCanvasProps {
  primaryGlyph: string;
  secondaryGlyph?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  language: 'ar' | 'en';
  soundEnabled: boolean;
  isAlreadyCompleted?: boolean;
  onComplete?: () => void;
}

const PEN_COLORS = [
  { hex: '#4A90E2', label: 'أزرق' },
  { hex: '#4CAF50', label: 'أخضر' },
  { hex: '#F59E0B', label: 'برتقالي' },
  { hex: '#7C69EF', label: 'بنفسجي' },
];

export const LetterTracingCanvas: React.FC<LetterTracingCanvasProps> = ({
  primaryGlyph,
  secondaryGlyph,
  primaryLabel = 'كبير',
  secondaryLabel = 'صغير',
  language,
  soundEnabled,
  isAlreadyCompleted = false,
  onComplete,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);

  const [activeCase, setActiveCase] = useState<'primary' | 'secondary'>('primary');
  const [penColor, setPenColor] = useState<string>(PEN_COLORS[0].hex);
  const [pointsCount, setPointsCount] = useState(0);
  const [tracedDone, setTracedDone] = useState(false);
  const [hintMessage, setHintMessage] = useState<string | null>(null);

  const activeGlyph =
    activeCase === 'secondary' && secondaryGlyph ? secondaryGlyph : primaryGlyph;

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setPointsCount(0);
    setHintMessage(null);
  };

  useEffect(() => {
    setActiveCase('primary');
    setTracedDone(false);
    setPointsCount(0);
    setHintMessage(null);
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
  }, [primaryGlyph, secondaryGlyph]);

  const getPointerPosition = (
    e: React.PointerEvent<HTMLCanvasElement>
  ): { x: number; y: number } => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    const pos = getPointerPosition(e);
    isDrawingRef.current = true;
    lastPointRef.current = pos;
    setHintMessage(null);

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = penColor;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 11, 0, Math.PI * 2);
      ctx.fill();
    }
    setPointsCount((c) => c + 1);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !lastPointRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pos = getPointerPosition(e);
    ctx.strokeStyle = penColor;
    ctx.lineWidth = 22;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();

    lastPointRef.current = pos;
    setPointsCount((c) => c + 1);
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  const handleFinishTrace = () => {
    if (pointsCount < 10) {
      playTryAgainNote(soundEnabled);
      setHintMessage('مرّر إصبعك على الحرف داخل اللوحة أولاً يا بطل!');
      return;
    }

    playSuccessChime(soundEnabled);
    setTracedDone(true);
    setHintMessage(null);
    onComplete?.();
  };

  return (
    <div className="rounded-3xl bg-white border-2 border-[#BFDBFE] p-5 md:p-6 space-y-4 shadow-sm">
      {/* Rafiq Guidance Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <RafiqMascotPose
            pose={tracedDone || isAlreadyCompleted ? 'celebrating' : 'teaching'}
            size={64}
            className="shrink-0"
          />
          <div>
            <h4 className="text-lg font-extrabold text-[#1E293B]">
              تتبع الحرف بالإصبع
            </h4>
            <p className="text-xs md:text-sm font-semibold text-[#475569]">
              مرّر إصبعك بهدوء فوق الحرف المرسوم باللون الفاتح
            </p>
          </div>
        </div>

        {/* Optional Uppercase / Lowercase switch for English */}
        {secondaryGlyph && (
          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F1F5F9]">
            <button
              type="button"
              onClick={() => {
                playGentleTap(soundEnabled);
                setActiveCase('primary');
                clearCanvas();
              }}
              className={`min-h-[38px] px-3.5 rounded-lg text-xs font-extrabold transition-colors ${
                activeCase === 'primary'
                  ? 'bg-white text-[#1D70B8] shadow-sm'
                  : 'text-[#64748B] hover:text-[#1E293B]'
              }`}
            >
              {primaryLabel} ({primaryGlyph})
            </button>
            <button
              type="button"
              onClick={() => {
                playGentleTap(soundEnabled);
                setActiveCase('secondary');
                clearCanvas();
              }}
              className={`min-h-[38px] px-3.5 rounded-lg text-xs font-extrabold transition-colors ${
                activeCase === 'secondary'
                  ? 'bg-white text-[#1D70B8] shadow-sm'
                  : 'text-[#64748B] hover:text-[#1E293B]'
              }`}
            >
              {secondaryLabel} ({secondaryGlyph})
            </button>
          </div>
        )}
      </div>

      {/* Pen Color Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-[#475569]" />
          <span className="text-xs font-bold text-[#475569]">لون القلم:</span>
          <div className="flex items-center gap-2">
            {PEN_COLORS.map((color) => (
              <button
                key={color.hex}
                type="button"
                aria-label={`لون ${color.label}`}
                onClick={() => {
                  playGentleTap(soundEnabled);
                  setPenColor(color.hex);
                }}
                className={`w-8 h-8 rounded-full border-2 transition-transform ${
                  penColor === color.hex
                    ? 'border-[#1E293B] scale-110'
                    : 'border-white shadow-sm'
                }`}
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            playGentleTap(soundEnabled);
            clearCanvas();
          }}
          className="min-h-[40px] px-4 rounded-full bg-white hover:bg-[#F1F5F9] border border-[#CBD5E1] text-[#334155] text-xs md:text-sm font-extrabold inline-flex items-center gap-1.5"
        >
          <Eraser className="w-4 h-4" />
          <span>مسح اللوحة</span>
        </button>
      </div>

      {/* Tracing Stage: Faint Guide Layer + Drawing Canvas */}
      <div className="relative w-full max-w-[420px] mx-auto aspect-[4/3] rounded-3xl bg-[#F8FAFC] border-2 border-dashed border-[#93C5FD] overflow-hidden select-none">
        {/* Background Faint Guide Letter */}
        <div
          aria-hidden="true"
          dir={language === 'en' ? 'ltr' : 'rtl'}
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        >
          <span
            className="font-extrabold leading-none text-[#CBD5E1]/85"
            style={{ fontSize: 'clamp(7.5rem, 22vw, 11rem)' }}
          >
            {activeGlyph}
          </span>
        </div>

        {/* Drawing Canvas */}
        <canvas
          ref={canvasRef}
          width={560}
          height={420}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative z-10 w-full h-full cursor-crosshair touch-none"
        />
      </div>

      {hintMessage && (
        <div className="rounded-2xl bg-[#FFF7ED] border border-[#FED7AA] px-4 py-3 text-sm font-bold text-[#9A3412] text-center">
          {hintMessage}
        </div>
      )}

      {tracedDone ? (
        <div className="rounded-2xl bg-[#DCFCE7] border border-[#86EFAC] p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[#14532D] text-base font-extrabold">
            <Sparkles className="w-5 h-5 text-[#16A34A]" />
            <span>أحسنت! تتبع رائع للحرف 🌟</span>
          </div>
          <button
            type="button"
            onClick={() => {
              playGentleTap(soundEnabled);
              setTracedDone(false);
              clearCanvas();
            }}
            className="min-h-[42px] px-4 rounded-full bg-white border border-[#86EFAC] text-[#166534] text-xs md:text-sm font-extrabold"
          >
            تدريب مرة أخرى
          </button>
        </div>
      ) : (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleFinishTrace}
            className="min-h-[52px] px-8 py-3 rounded-full bg-[#4CAF50] hover:bg-[#43A047] text-white text-base font-extrabold inline-flex items-center gap-2 rafiq-green-shadow transition-transform active:scale-[0.98]"
          >
            <CheckCircle2 className="w-5 h-5" />
            <span>أنهيت تتبع الحرف</span>
          </button>
        </div>
      )}
    </div>
  );
};
