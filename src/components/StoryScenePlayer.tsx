import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import { InteractiveStoryScene, StorySceneMood } from '../data/interactiveStoryData';
import { toArabicDigits } from '../data/learningData';
import { playGentleTap, speakArabic } from '../utils/audio';

interface StoryScenePlayerProps {
  scene: InteractiveStoryScene;
  isPausedForQuestion: boolean;
  soundEnabled: boolean;
  onSceneFinished: () => void;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function drawRafiqCharacter(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  t: number,
  wave: boolean
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // Subtle floating shadow
  ctx.fillStyle = 'rgba(30, 41, 59, 0.09)';
  ctx.beginPath();
  ctx.ellipse(0, 56, 32, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  const bobY = Math.sin(t * 2.2) * 3;
  ctx.translate(0, bobY);

  // Body / Shoulders
  ctx.fillStyle = '#60A5FA';
  drawRoundedRect(ctx, -28, 22, 56, 28, 14);
  ctx.fill();

  // Heart / Energy badge on chest
  ctx.fillStyle = '#4CAF50';
  ctx.beginPath();
  ctx.arc(0, 36, 5.5, 0, Math.PI * 2);
  ctx.fill();

  // Waving arm (right side)
  ctx.save();
  ctx.translate(29, 28);
  const armAngle = wave ? -0.65 + Math.sin(t * 5) * 0.25 : 0.2;
  ctx.rotate(armAngle);
  ctx.fillStyle = '#93C5FD';
  drawRoundedRect(ctx, -4, 0, 9, 22, 4.5);
  ctx.fill();
  ctx.fillStyle = '#FFC107';
  ctx.beginPath();
  ctx.arc(0.5, 22, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Left resting arm
  ctx.save();
  ctx.translate(-29, 28);
  ctx.rotate(-0.2);
  ctx.fillStyle = '#93C5FD';
  drawRoundedRect(ctx, -5, 0, 9, 22, 4.5);
  ctx.fill();
  ctx.restore();

  // Antenna
  ctx.strokeStyle = '#4A90E2';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.lineTo(0, -47);
  ctx.stroke();

  ctx.fillStyle = '#FFC107';
  ctx.beginPath();
  ctx.arc(0, -50, 6, 0, Math.PI * 2);
  ctx.fill();

  // Side ears
  ctx.fillStyle = '#93C5FD';
  drawRoundedRect(ctx, -37, -14, 7, 18, 3.5);
  ctx.fill();
  drawRoundedRect(ctx, 30, -14, 7, 18, 3.5);
  ctx.fill();

  // Head
  ctx.fillStyle = '#4A90E2';
  drawRoundedRect(ctx, -31, -34, 62, 49, 18);
  ctx.fill();

  // Screen Face
  ctx.fillStyle = '#EFF6FF';
  drawRoundedRect(ctx, -23, -25, 46, 30, 10);
  ctx.fill();

  // Gentle blinking eyes
  const isBlinking = Math.sin(t * 1.4) > 0.96;
  ctx.fillStyle = '#1E293B';
  if (isBlinking) {
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-14, -12);
    ctx.lineTo(-7, -12);
    ctx.moveTo(7, -12);
    ctx.lineTo(14, -12);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(-10.5, -12, 4, 0, Math.PI * 2);
    ctx.arc(10.5, -12, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-9.2, -13.5, 1.3, 0, Math.PI * 2);
    ctx.arc(11.8, -13.5, 1.3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Smile
  ctx.strokeStyle = '#4A90E2';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, -5, 8, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  ctx.restore();
}

function drawChildFace(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  mood: StorySceneMood,
  shirtColor: string,
  t: number
) {
  ctx.save();
  ctx.translate(cx, cy);

  // Shoulders
  ctx.fillStyle = shirtColor;
  ctx.beginPath();
  ctx.moveTo(-34, 54);
  ctx.quadraticCurveTo(-32, 22, 0, 22);
  ctx.quadraticCurveTo(32, 22, 34, 54);
  ctx.closePath();
  ctx.fill();

  // Head
  ctx.fillStyle = '#FDE2C8';
  ctx.beginPath();
  ctx.arc(0, -4, 28, 0, Math.PI * 2);
  ctx.fill();

  // Soft hair cap
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.arc(0, -10, 28, Math.PI, 2 * Math.PI);
  ctx.fill();

  // Eyes & Mouth by mood
  ctx.strokeStyle = '#1E293B';
  ctx.fillStyle = '#1E293B';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';

  if (mood === 'happy') {
    // Happy rosy cheeks
    ctx.fillStyle = 'rgba(248, 113, 113, 0.35)';
    ctx.beginPath();
    ctx.arc(-15, 2, 4.5, 0, Math.PI * 2);
    ctx.arc(15, 2, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Smiling eyes
    ctx.beginPath();
    ctx.arc(-10, -4, 4.5, Math.PI, 2 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(10, -4, 4.5, Math.PI, 2 * Math.PI);
    ctx.stroke();

    // Big warm smile
    ctx.beginPath();
    ctx.arc(0, 3, 10, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  } else if (mood === 'sad') {
    // Sad brows
    ctx.beginPath();
    ctx.moveTo(-15, -12);
    ctx.lineTo(-6, -15);
    ctx.moveTo(15, -12);
    ctx.lineTo(6, -15);
    ctx.stroke();

    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.arc(-10, -5, 3, 0, Math.PI * 2);
    ctx.arc(10, -5, 3, 0, Math.PI * 2);
    ctx.fill();

    // Gentle animated tear
    const tearOffset = (t * 14) % 10;
    ctx.fillStyle = '#4A90E2';
    ctx.beginPath();
    ctx.arc(-12, 3 + tearOffset * 0.4, 2.8, 0, Math.PI * 2);
    ctx.fill();

    // Downturned mouth
    ctx.beginPath();
    ctx.arc(0, 14, 8, 1.2 * Math.PI, 1.8 * Math.PI);
    ctx.stroke();
  } else if (mood === 'worried') {
    // Raised worried brows
    ctx.beginPath();
    ctx.moveTo(-15, -13);
    ctx.quadraticCurveTo(-10, -16, -6, -11);
    ctx.moveTo(15, -13);
    ctx.quadraticCurveTo(10, -16, 6, -11);
    ctx.stroke();

    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.arc(-10, -5, 3.2, 0, Math.PI * 2);
    ctx.arc(10, -5, 3.2, 0, Math.PI * 2);
    ctx.fill();

    // Wavy mouth
    ctx.beginPath();
    ctx.moveTo(-9, 9);
    ctx.quadraticCurveTo(-4, 5, 0, 9);
    ctx.quadraticCurveTo(4, 13, 9, 9);
    ctx.stroke();
  } else {
    // Tired closed eyes + peaceful yawn
    ctx.beginPath();
    ctx.arc(-10, -5, 4.5, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(10, -5, 4.5, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();

    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.ellipse(0, 9, 4.5, 3.8, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function renderStoryCanvas(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  mood: StorySceneMood,
  progressRatio: number,
  t: number
) {
  ctx.clearRect(0, 0, w, h);

  // Sky / Backdrop
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
  if (mood === 'tired') {
    skyGrad.addColorStop(0, '#1E293B');
    skyGrad.addColorStop(1, '#312E81');
  } else if (mood === 'sad') {
    skyGrad.addColorStop(0, '#DBEAFE');
    skyGrad.addColorStop(1, '#EFF6FF');
  } else if (mood === 'worried') {
    skyGrad.addColorStop(0, '#FEF3C7');
    skyGrad.addColorStop(1, '#FFFBEB');
  } else {
    skyGrad.addColorStop(0, '#DCEEFB');
    skyGrad.addColorStop(1, '#F8FAFC');
  }
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // Soft clouds (daytime scenes)
  if (mood !== 'tired') {
    const cloudDrift = Math.sin(t * 0.4) * 14;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
    [
      { x: 110 + cloudDrift, y: 58, r: 22 },
      { x: 136 + cloudDrift, y: 52, r: 26 },
      { x: 162 + cloudDrift, y: 60, r: 20 },
      { x: w - 150 - cloudDrift * 0.7, y: 74, r: 20 },
      { x: w - 122 - cloudDrift * 0.7, y: 68, r: 25 },
      { x: w - 96 - cloudDrift * 0.7, y: 75, r: 18 },
    ].forEach((c) => {
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  // Ground hill
  ctx.fillStyle =
    mood === 'tired'
      ? '#334155'
      : mood === 'sad'
      ? '#CBD5E1'
      : mood === 'worried'
      ? '#FDE68A'
      : '#BBF7D0';
  ctx.beginPath();
  ctx.moveTo(0, h - 72);
  ctx.quadraticCurveTo(w * 0.5, h - 98, w, h - 70);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  if (mood === 'intro') {
    // Warm sun
    ctx.fillStyle = '#FFC107';
    ctx.beginPath();
    ctx.arc(w - 86, 62, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 193, 7, 0.3)';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(w - 86, 62, 34, 0, Math.PI * 2);
    ctx.stroke();

    // Emotions City colorful calm buildings in background
    const buildings = [
      { x: 96, w: 68, h: 118, color: '#93C5FD', roof: '#4A90E2', icon: '😊' },
      { x: 178, w: 72, h: 142, color: '#A7F3D0', roof: '#4CAF50', icon: '😢' },
      { x: 264, w: 68, h: 126, color: '#FDE68A', roof: '#F59E0B', icon: '😟' },
      { x: 346, w: 70, h: 112, color: '#C7D2FE', roof: '#6366F1', icon: '😴' },
    ];
    buildings.forEach((b, idx) => {
      const topY = h - 76 - b.h;
      ctx.fillStyle = b.color;
      drawRoundedRect(ctx, b.x, topY, b.w, b.h, 12);
      ctx.fill();

      // Roof banner
      ctx.fillStyle = b.roof;
      drawRoundedRect(ctx, b.x + 8, topY - 12, b.w - 16, 16, 8);
      ctx.fill();

      // Windows
      ctx.fillStyle = 'rgba(255,255,255,0.8)';
      drawRoundedRect(ctx, b.x + 14, topY + 22, 16, 16, 4);
      ctx.fill();
      drawRoundedRect(ctx, b.x + b.w - 30, topY + 22, 16, 16, 4);
      ctx.fill();

      // Gentle glowing emotion medallion floating above building
      const floatY = topY - 30 + Math.sin(t * 2 + idx) * 4;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(b.x + b.w / 2, floatY, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '18px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(b.icon, b.x + b.w / 2, floatY + 1);
    });

    // Rafiq smoothly glides along the road toward center-right
    const rafiqX = w - 120 - Math.min(1, progressRatio * 1.15) * (w * 0.28);
    drawRafiqCharacter(ctx, rafiqX, h - 108, 1.05, t, true);
  } else if (mood === 'happy') {
    // Sunny park tree
    ctx.fillStyle = '#92400E';
    drawRoundedRect(ctx, 74, h - 154, 18, 86, 6);
    ctx.fill();
    ctx.fillStyle = '#4CAF50';
    ctx.beginPath();
    ctx.arc(83, h - 172, 42, 0, Math.PI * 2);
    ctx.arc(56, h - 154, 28, 0, Math.PI * 2);
    ctx.arc(110, h - 154, 28, 0, Math.PI * 2);
    ctx.fill();

    // Sun
    ctx.fillStyle = '#FFC107';
    ctx.beginPath();
    ctx.arc(w - 78, 60, 25, 0, Math.PI * 2);
    ctx.fill();

    // Gently bouncing colorful ball
    const bounceY = Math.abs(Math.sin(t * 3.1)) * 28;
    ctx.fillStyle = '#E5534B';
    ctx.beginPath();
    ctx.arc(w * 0.5, h - 82 - bounceY, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(w * 0.5, h - 82 - bounceY, 10, 0.2, 2.2);
    ctx.stroke();

    // Happy friend + Rafiq
    drawChildFace(ctx, w * 0.34, h - 116, 'happy', '#4CAF50', t);
    drawRafiqCharacter(ctx, w * 0.68, h - 110, 0.96, t, true);
  } else if (mood === 'sad') {
    // Soft raindrops
    ctx.strokeStyle = '#60A5FA';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    for (let i = 0; i < 10; i++) {
      const rx = 70 + i * 52;
      const ry = ((t * 45 + i * 33) % (h - 90)) + 20;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 4, ry + 11);
      ctx.stroke();
    }

    // Park bench
    ctx.fillStyle = '#94A3B8';
    drawRoundedRect(ctx, w * 0.24, h - 102, 160, 14, 6);
    ctx.fill();
    drawRoundedRect(ctx, w * 0.27, h - 88, 12, 24, 4);
    ctx.fill();
    drawRoundedRect(ctx, w * 0.49, h - 88, 12, 24, 4);
    ctx.fill();

    // Sad child & comforting Rafiq
    drawChildFace(ctx, w * 0.35, h - 122, 'sad', '#4A90E2', t);
    drawRafiqCharacter(ctx, w * 0.65, h - 110, 0.96, t, false);
  } else if (mood === 'worried') {
    // Welcoming classroom door frame
    ctx.fillStyle = '#FFFFFF';
    drawRoundedRect(ctx, 64, h - 208, 96, 136, 14);
    ctx.fill();
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = '#FEF3C7';
    drawRoundedRect(ctx, 82, h - 188, 60, 34, 8);
    ctx.fill();

    // Calm breathing bubble beside Rafiq
    const breathRadius = 22 + Math.sin(t * 1.5) * 8;
    ctx.fillStyle = 'rgba(74, 144, 226, 0.18)';
    ctx.beginPath();
    ctx.arc(w * 0.52, 86, breathRadius + 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(74, 144, 226, 0.35)';
    ctx.beginPath();
    ctx.arc(w * 0.52, 86, breathRadius, 0, Math.PI * 2);
    ctx.fill();

    drawChildFace(ctx, w * 0.38, h - 116, 'worried', '#F59E0B', t);
    drawRafiqCharacter(ctx, w * 0.68, h - 110, 0.96, t, true);
  } else {
    // Tired / Evening scene: crescent moon + soft twinkling stars
    ctx.fillStyle = '#FDE047';
    ctx.beginPath();
    ctx.arc(w - 88, 62, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.arc(w - 78, 56, 19, 0, Math.PI * 2);
    ctx.fill();

    [
      { x: 90, y: 54 },
      { x: 185, y: 42 },
      { x: 295, y: 66 },
      { x: 405, y: 45 },
    ].forEach((s, idx) => {
      const alpha = 0.45 + 0.45 * Math.sin(t * 2 + idx);
      ctx.fillStyle = `rgba(254, 240, 138, ${alpha})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, 4, 0, Math.PI * 2);
      ctx.fill();
    });

    // Cozy bed pillow
    ctx.fillStyle = '#E0E7FF';
    drawRoundedRect(ctx, w * 0.22, h - 98, 148, 32, 14);
    ctx.fill();

    drawChildFace(ctx, w * 0.35, h - 118, 'tired', '#6366F1', t);

    // Floating calm Zzz
    const zFloat = Math.sin(t * 1.8) * 5;
    ctx.fillStyle = '#C7D2FE';
    ctx.font = 'bold 20px Cairo, sans-serif';
    ctx.fillText('z', w * 0.45, h - 150 + zFloat);
    ctx.font = 'bold 15px Cairo, sans-serif';
    ctx.fillText('z', w * 0.48, h - 166 + zFloat);

    drawRafiqCharacter(ctx, w * 0.68, h - 110, 0.96, t, false);
  }
}

export const StoryScenePlayer: React.FC<StoryScenePlayerProps> = ({
  scene,
  isPausedForQuestion,
  soundEnabled,
  onSceneFinished,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const finishedNotifiedRef = useRef(false);

  // Reset playback cleanly whenever scene changes
  useEffect(() => {
    setElapsed(0);
    setIsPlaying(!isPausedForQuestion);
    finishedNotifiedRef.current = false;
  }, [scene.id, isPausedForQuestion]);

  // Pause animation progression when question modal/panel is active
  useEffect(() => {
    if (isPausedForQuestion) {
      setIsPlaying(false);
    }
  }, [isPausedForQuestion]);

  // Smooth Canvas animation + timer loop
  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.08, (now - lastTs) / 1000);
      lastTs = now;

      let nextElapsed = elapsed;
      if (isPlaying && !isPausedForQuestion) {
        setElapsed((prev) => {
          const updated = Math.min(scene.durationSeconds, prev + dt);
          nextElapsed = updated;
          if (updated >= scene.durationSeconds && !finishedNotifiedRef.current) {
            finishedNotifiedRef.current = true;
            window.setTimeout(() => onSceneFinished(), 180);
          }
          return updated;
        });
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const cssWidth = canvas.clientWidth || 640;
        const cssHeight = canvas.clientHeight || 320;
        if (canvas.width !== Math.round(cssWidth * dpr) || canvas.height !== Math.round(cssHeight * dpr)) {
          canvas.width = Math.round(cssWidth * dpr);
          canvas.height = Math.round(cssHeight * dpr);
        }
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.save();
          ctx.scale(dpr, dpr);
          const ratio = Math.min(1, nextElapsed / Math.max(1, scene.durationSeconds));
          renderStoryCanvas(ctx, cssWidth, cssHeight, scene.mood, ratio, now / 1000);
          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [elapsed, isPausedForQuestion, isPlaying, onSceneFinished, scene.durationSeconds, scene.mood]);

  const progressPercent = Math.min(
    100,
    Math.round((elapsed / Math.max(1, scene.durationSeconds)) * 100)
  );
  const captionIndex = Math.min(
    scene.videoCaptions.length - 1,
    Math.floor((elapsed / Math.max(1, scene.durationSeconds)) * scene.videoCaptions.length)
  );
  const currentCaption = scene.videoCaptions[captionIndex] ?? scene.videoCaptions[0];

  const handleTogglePlay = () => {
    playGentleTap(soundEnabled);
    if (elapsed >= scene.durationSeconds) {
      setElapsed(0);
      finishedNotifiedRef.current = false;
      setIsPlaying(true);
    } else {
      setIsPlaying((p) => !p);
    }
  };

  const handleReplayClip = () => {
    playGentleTap(soundEnabled);
    setElapsed(0);
    finishedNotifiedRef.current = false;
    setIsPlaying(true);
  };

  return (
    <div
      className="rounded-3xl border-2 overflow-hidden bg-white shadow-[0_8px_24px_rgba(30,41,59,0.06)]"
      style={{ borderColor: scene.borderColor }}
    >
      {/* Animated Video / Scene Stage */}
      <div className="relative w-full aspect-[16/9] max-h-[320px] bg-[#EFF6FF]">
        <canvas
          ref={canvasRef}
          className="w-full h-full block"
          aria-label={scene.title}
        />

        {/* Top Scene Type Badge */}
        <div className="absolute top-3 right-3 flex items-center gap-2">
          <span
            className="px-3.5 py-1.5 rounded-full text-xs md:text-sm font-extrabold text-white shadow-sm inline-flex items-center gap-1.5"
            style={{ backgroundColor: scene.accentColor }}
          >
            {scene.kind === 'video' ? (
              <Play className="w-3.5 h-3.5 fill-white" />
            ) : (
              <Sparkles className="w-3.5 h-3.5" />
            )}
            <span>{scene.badgeLabel}</span>
          </span>
        </div>

        {/* Listen Button inside stage */}
        <button
          type="button"
          onClick={() => {
            playGentleTap(soundEnabled);
            speakArabic(scene.narrationText, soundEnabled);
          }}
          className="absolute top-3 left-3 min-h-[44px] px-3.5 rounded-full bg-white/95 hover:bg-white text-[#1E293B] border border-[#E2E8F0] shadow-sm inline-flex items-center gap-1.5 text-xs md:text-sm font-extrabold transition-colors"
          aria-label="استمع لقصة المشهد"
        >
          <Volume2 className="w-4 h-4 text-[#4A90E2]" />
          <span>استمع</span>
        </button>

        {/* Bottom Caption Overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex justify-center pointer-events-none">
          <div className="bg-white/95 backdrop-blur-sm border border-[#E2E8F0] rounded-2xl px-4 py-2 shadow-sm max-w-xl text-center">
            <p className="text-sm md:text-base font-extrabold text-[#1E293B]">{currentCaption}</p>
          </div>
        </div>
      </div>

      {/* Video Player Controls Bar */}
      <div className="px-4 py-3 bg-[#F8FAFC] border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleTogglePlay}
            disabled={isPausedForQuestion}
            className="min-h-[44px] px-4 rounded-full bg-[#4A90E2] hover:bg-[#3B7FD0] disabled:bg-[#CBD5E1] text-white text-sm font-extrabold inline-flex items-center gap-1.5 transition-colors"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
            <span>{isPlaying ? 'إيقاف مؤقت' : 'تشغيل'}</span>
          </button>

          <button
            type="button"
            onClick={handleReplayClip}
            disabled={isPausedForQuestion}
            className="min-h-[44px] min-w-[44px] px-3 rounded-full bg-white hover:bg-[#F1F5F9] disabled:opacity-50 border border-[#E2E8F0] text-[#475569] inline-flex items-center justify-center gap-1.5 text-sm font-bold transition-colors"
            aria-label="إعادة عرض المشهد"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="hidden sm:inline">إعادة المشهد</span>
          </button>
        </div>

        {/* Scrubber & Time */}
        <div className="flex-1 min-w-[140px] flex items-center gap-3">
          <div className="flex-1 h-2.5 bg-[#E2E8F0] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-150"
              style={{ width: `${progressPercent}%`, backgroundColor: scene.accentColor }}
            />
          </div>
          <span className="text-xs font-extrabold text-[#475569] tabular-nums shrink-0" dir="ltr">
            {toArabicDigits(0)}:{toArabicDigits(Math.floor(elapsed)).padStart(2, '٠')} /{' '}
            {toArabicDigits(0)}:{toArabicDigits(scene.durationSeconds).padStart(2, '٠')}
          </span>
        </div>
      </div>
    </div>
  );
};
