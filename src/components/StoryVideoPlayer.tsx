import React, { useEffect, useRef, useState } from 'react';
import { Film, Pause, Play, RotateCcw, Volume2 } from 'lucide-react';
import { LibraryStoryScene, RafiqStoryPose, StorySceneVisualType } from '../data/interactiveStoryData';
import { toArabicDigits } from '../data/learningData';
import { RafiqMascotPose } from './RafiqMascotPose';
import { playGentleTap, speakArabic, stopSpeaking } from '../utils/audio';

interface StoryVideoPlayerProps {
  scene: LibraryStoryScene;
  activePose: RafiqStoryPose;
  isChallengeSolved: boolean;
  soundEnabled: boolean;
  fallbackVideoUrl?: string;
  onPlaybackEnded?: () => void;
}

const TeddySvg: React.FC<{ size?: number }> = ({ size = 76 }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
    {/* Ears */}
    <circle cx="23" cy="22" r="9" fill="#B45309" />
    <circle cx="23" cy="22" r="4.5" fill="#FDE68A" />
    <circle cx="57" cy="22" r="9" fill="#B45309" />
    <circle cx="57" cy="22" r="4.5" fill="#FDE68A" />
    {/* Body */}
    <ellipse cx="40" cy="56" rx="18" ry="16" fill="#D97706" />
    <ellipse cx="40" cy="57" rx="10" ry="10" fill="#FEF3C7" />
    {/* Arms & Legs */}
    <circle cx="20" cy="50" r="7" fill="#B45309" />
    <circle cx="60" cy="50" r="7" fill="#B45309" />
    <circle cx="28" cy="70" r="7" fill="#B45309" />
    <circle cx="52" cy="70" r="7" fill="#B45309" />
    {/* Head */}
    <circle cx="40" cy="31" r="17" fill="#D97706" />
    <ellipse cx="40" cy="35" rx="9" ry="7" fill="#FEF3C7" />
    {/* Eyes & Nose */}
    <circle cx="33.5" cy="28" r="2.5" fill="#1E293B" />
    <circle cx="46.5" cy="28" r="2.5" fill="#1E293B" />
    <ellipse cx="40" cy="33" rx="3.2" ry="2.2" fill="#451A03" />
    <path d="M36 37C38 39 42 39 44 37" stroke="#451A03" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const BalloonSvg: React.FC<{ color: string; size?: number }> = ({ color, size = 64 }) => (
  <svg width={size} height={size * 1.3} viewBox="0 0 60 78" fill="none" aria-hidden="true">
    <path d="M30 49C30 58 26 66 30 76" stroke="#64748B" strokeWidth="2.2" strokeLinecap="round" />
    <ellipse cx="30" cy="27" rx="20" ry="23" fill={color} />
    <path d="M27 49L33 49L30 53Z" fill={color} />
    <ellipse cx="22" cy="19" rx="4" ry="8" transform="rotate(-18 22 19)" fill="#FFFFFF" fillOpacity="0.38" />
  </svg>
);

const SceneVisualIllustration: React.FC<{
  visualType: StorySceneVisualType;
  isSolved: boolean;
}> = ({ visualType, isSolved }) => {
  switch (visualType) {
    case 'kingdom-empty':
      return (
        <svg viewBox="0 0 280 180" className="w-full max-w-[270px] h-auto" aria-hidden="true">
          <rect x="10" y="16" width="260" height="148" rx="24" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          {/* Faded gray kingdom */}
          <path d="M20 132Q140 112 260 132V156Q260 164 252 164H28Q20 164 20 156Z" fill="#CBD5E1" />
          <rect x="78" y="76" width="40" height="58" rx="4" fill="#94A3B8" />
          <path d="M74 76L98 50L122 76Z" fill="#64748B" />
          <rect x="158" y="64" width="46" height="70" rx="4" fill="#94A3B8" />
          <path d="M153 64L181 36L209 64Z" fill="#64748B" />
          <rect x="116" y="88" width="44" height="46" rx="4" fill="#CBD5E1" />
          <path d="M130 134V112C130 107 134 103 138 103C142 103 146 107 146 112V134H130Z" fill="#64748B" />
          <circle cx="52" cy="48" r="14" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 3" />
          <text x="140" y="34" textAnchor="middle" fill="#64748B" fontSize="13" fontWeight="700">
            ؟ 🎨 ؟
          </text>
        </svg>
      );

    case 'red-apple':
      return (
        <svg viewBox="0 0 220 170" className="w-full max-w-[210px] h-auto" aria-hidden="true">
          <circle cx="110" cy="88" r="66" fill="#FEE2E2" />
          <path
            d="M110 48C90 48 68 62 68 91C68 120 88 142 104 142C108 142 110 138 110 138C110 138 112 142 116 142C132 142 152 120 152 91C152 62 130 48 110 48Z"
            fill="#E5534B"
          />
          <path d="M110 48C110 36 115 28 124 23" stroke="#78350F" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M113 35C126 30 137 34 139 42C128 46 119 44 113 35Z" fill="#4CAF50" />
          <ellipse cx="89" cy="77" rx="7" ry="15" transform="rotate(-15 89 77)" fill="#FFFFFF" fillOpacity="0.35" />
          {isSolved && (
            <circle cx="158" cy="42" r="14" fill="#4CAF50" />
          )}
        </svg>
      );

    case 'yellow-sun':
      return (
        <svg viewBox="0 0 220 170" className="w-full max-w-[210px] h-auto" aria-hidden="true">
          <circle cx="110" cy="85" r="66" fill="#FEF9C3" />
          <circle cx="110" cy="85" r="34" fill="#F5B800" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="110"
              y1="32"
              x2="110"
              y2="43"
              stroke="#F5B800"
              strokeWidth="6"
              strokeLinecap="round"
              transform={`rotate(${deg} 110 85)`}
            />
          ))}
          <circle cx="100" cy="81" r="3.5" fill="#713F12" />
          <circle cx="120" cy="81" r="3.5" fill="#713F12" />
          <path d="M101 92C105 97 115 97 119 92" stroke="#713F12" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );

    case 'green-tree':
      return (
        <svg viewBox="0 0 220 170" className="w-full max-w-[210px] h-auto" aria-hidden="true">
          <circle cx="110" cy="85" r="66" fill="#DCFCE7" />
          <rect x="99" y="102" width="22" height="44" rx="6" fill="#92400E" />
          <circle cx="110" cy="68" r="38" fill="#4CAF50" />
          <circle cx="84" cy="84" r="24" fill="#4CAF50" />
          <circle cx="136" cy="84" r="24" fill="#4CAF50" />
          <circle cx="98" cy="56" r="10" fill="#86EFAC" fillOpacity="0.65" />
        </svg>
      );

    case 'blue-sky':
      return (
        <svg viewBox="0 0 240 170" className="w-full max-w-[230px] h-auto" aria-hidden="true">
          <rect x="16" y="18" width="208" height="134" rx="26" fill="#DBEAFE" stroke="#93C5FD" strokeWidth="3" />
          <rect x="26" y="28" width="188" height="114" rx="20" fill="#60A5FA" fillOpacity="0.35" />
          {/* Soft white clouds in blue sky */}
          <circle cx="76" cy="76" r="18" fill="#FFFFFF" />
          <circle cx="96" cy="68" r="22" fill="#FFFFFF" />
          <circle cx="116" cy="77" r="16" fill="#FFFFFF" />
          <circle cx="162" cy="100" r="15" fill="#FFFFFF" />
          <circle cx="180" cy="95" r="19" fill="#FFFFFF" />
          <circle cx="196" cy="102" r="13" fill="#FFFFFF" />
        </svg>
      );

    case 'kingdom-colorful':
      return (
        <svg viewBox="0 0 280 180" className="w-full max-w-[270px] h-auto" aria-hidden="true">
          <rect x="10" y="16" width="260" height="148" rx="24" fill="#DBEAFE" />
          {/* Rainbow */}
          <path d="M40 120A100 90 0 0 1 240 120" stroke="#E5534B" strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M50 120A90 80 0 0 1 230 120" stroke="#F5B800" strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M60 120A80 70 0 0 1 220 120" stroke="#4CAF50" strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M70 120A70 60 0 0 1 210 120" stroke="#4A90E2" strokeWidth="7" fill="none" strokeLinecap="round" />
          {/* Sun & Green hill */}
          <circle cx="236" cy="46" r="18" fill="#FFC107" />
          <path d="M10 132Q140 112 270 132V156Q270 164 262 164H18Q10 164 10 156Z" fill="#4CAF50" />
          {/* Colorful Castle */}
          <rect x="82" y="82" width="38" height="54" rx="4" fill="#FFFFFF" />
          <path d="M78 82L101 56L124 82Z" fill="#E5534B" />
          <rect x="160" y="72" width="44" height="64" rx="4" fill="#FFFFFF" />
          <path d="M155 72L182 44L209 72Z" fill="#4A90E2" />
          <rect x="118" y="92" width="44" height="44" rx="4" fill="#FEF9C3" />
          <path d="M132 136V114C132 109 136 105 140 105C144 105 148 109 148 114V136H132Z" fill="#F59E0B" />
        </svg>
      );

    case 'treasure-map':
      return (
        <svg viewBox="0 0 260 175" className="w-full max-w-[250px] h-auto" aria-hidden="true">
          <rect x="24" y="20" width="212" height="134" rx="18" fill="#FEF3C7" stroke="#D97706" strokeWidth="4" />
          <path
            d="M52 124C74 96 106 116 128 84C148 56 178 66 204 46"
            stroke="#EA580C"
            strokeWidth="4.5"
            strokeDasharray="8 7"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="52" cy="124" r="8" fill="#4A90E2" />
          <circle cx="104" cy="102" r="6" fill="#4CAF50" />
          <circle cx="152" cy="68" r="6" fill="#F59E0B" />
          {/* Treasure X mark */}
          <path d="M196 38L212 54M212 38L196 54" stroke="#DC2626" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    case 'one-apple':
      return (
        <div className="flex items-center justify-center p-4">
          <svg width="112" height="112" viewBox="0 0 112 112" fill="none" aria-hidden="true">
            <circle cx="56" cy="56" r="52" fill="#FEE2E2" />
            <path
              d="M56 32C44 32 30 42 30 60C30 79 42 92 52 92C55 92 56 89 56 89C56 89 57 92 60 92C70 92 82 79 82 60C82 42 68 32 56 32Z"
              fill="#E5534B"
            />
            <path d="M56 32C56 24 59 19 65 16" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M58 24C66 21 73 23 74 28C67 31 61 29 58 24Z" fill="#4CAF50" />
          </svg>
        </div>
      );

    case 'two-teddies':
      return (
        <div className="flex items-center justify-center gap-4 p-2">
          <TeddySvg size={82} />
          <TeddySvg size={82} />
        </div>
      );

    case 'three-stars':
      return (
        <div className="flex items-center justify-center gap-3 p-3">
          {[0, 1, 2].map((idx) => (
            <svg key={idx} width="66" height="66" viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <path
                d="M32 6L39.5 22.5L57.5 25L44.2 37.5L47.5 55.5L32 46.8L16.5 55.5L19.8 37.5L6.5 25L24.5 22.5L32 6Z"
                fill="#FFC107"
                stroke="#D97706"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
            </svg>
          ))}
        </div>
      );

    case 'five-balloons':
      return (
        <div className="flex items-center justify-center gap-1.5 sm:gap-2.5 flex-wrap px-2">
          <BalloonSvg color="#E5534B" size={48} />
          <BalloonSvg color="#4A90E2" size={48} />
          <BalloonSvg color="#4CAF50" size={48} />
          <BalloonSvg color="#F5B800" size={48} />
          <BalloonSvg color="#8B5CF6" size={48} />
        </div>
      );

    case 'treasure-chest':
      return (
        <svg viewBox="0 0 240 170" className="w-full max-w-[230px] h-auto" aria-hidden="true">
          <circle cx="120" cy="88" r="68" fill="#FEF9C3" />
          {/* Open chest lid */}
          <path d="M52 72C52 46 82 32 120 32C158 32 188 46 188 72H52Z" fill="#B45309" stroke="#78350F" strokeWidth="4" />
          {/* Golden glow & gems inside */}
          <circle cx="88" cy="76" r="10" fill="#FFC107" />
          <circle cx="110" cy="70" r="12" fill="#FDE047" />
          <circle cx="134" cy="72" r="11" fill="#FFC107" />
          <circle cx="154" cy="77" r="9" fill="#4CAF50" />
          <polygon points="120,50 128,64 112,64" fill="#4A90E2" />
          {/* Chest base */}
          <rect x="48" y="80" width="144" height="58" rx="12" fill="#D97706" stroke="#78350F" strokeWidth="4" />
          <rect x="108" y="80" width="24" height="58" fill="#F5B800" />
          <rect x="106" y="96" width="28" height="22" rx="6" fill="#FEF08A" stroke="#78350F" strokeWidth="3" />
        </svg>
      );
  }
};

export const StoryVideoPlayer: React.FC<StoryVideoPlayerProps> = ({
  scene,
  activePose,
  isChallengeSolved,
  soundEnabled,
  fallbackVideoUrl,
  onPlaybackEnded,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoCheckState, setVideoCheckState] = useState<'idle' | 'available' | 'missing'>('idle');
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isPlayingPlaceholder, setIsPlayingPlaceholder] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const endedRef = useRef(false);

  const candidateVideoUrl = scene.videoUrl ?? fallbackVideoUrl ?? null;
  const hasMp4Video = Boolean(candidateVideoUrl) && videoCheckState === 'available' && !videoFailed;

  useEffect(() => {
    setVideoFailed(false);
    setIsVideoPlaying(false);
    setElapsed(0);
    setIsPlayingPlaceholder(false);
    endedRef.current = false;

    if (!candidateVideoUrl) {
      setVideoCheckState('missing');
      return;
    }

    let cancelled = false;
    setVideoCheckState('idle');

    // Silently check that the static MP4 actually exists and is not an SPA HTML fallback
    void (async () => {
      try {
        const res = await fetch(candidateVideoUrl, {
          method: 'HEAD',
          cache: 'no-cache',
        });
        if (cancelled) return;

        if (res.status === 405) {
          // Host blocks HEAD — let the <video> element verify and fall back via onError
          setVideoCheckState('available');
          return;
        }

        const contentType = (res.headers.get('content-type') || '').toLowerCase();
        const isVideoResponse =
          res.ok &&
          !contentType.includes('text/html') &&
          (contentType.startsWith('video/') || contentType.includes('octet-stream') || contentType === '');

        setVideoCheckState(isVideoResponse ? 'available' : 'missing');
      } catch {
        if (!cancelled) {
          setVideoCheckState('missing');
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [scene.id, candidateVideoUrl]);

  // Smooth calm playback progress for placeholder illustration mode
  useEffect(() => {
    if (hasMp4Video || !isPlayingPlaceholder) return;

    const timer = window.setInterval(() => {
      setElapsed((prev) => {
        const next = Math.min(scene.durationSeconds, prev + 0.2);
        if (next >= scene.durationSeconds && !endedRef.current) {
          endedRef.current = true;
          setIsPlayingPlaceholder(false);
          onPlaybackEnded?.();
        }
        return next;
      });
    }, 200);

    return () => window.clearInterval(timer);
  }, [hasMp4Video, isPlayingPlaceholder, onPlaybackEnded, scene.durationSeconds]);

  const progressPercent = Math.min(
    100,
    Math.round((elapsed / Math.max(1, scene.durationSeconds)) * 100)
  );

  const handleTogglePlay = () => {
    playGentleTap(soundEnabled);
    if (hasMp4Video && videoRef.current) {
      if (videoRef.current.paused) {
        stopSpeaking();
        void videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
      return;
    }

    if (elapsed >= scene.durationSeconds) {
      setElapsed(0);
      endedRef.current = false;
      setIsPlayingPlaceholder(true);
    } else {
      setIsPlayingPlaceholder((p) => !p);
    }
  };

  const handleReplayClip = () => {
    playGentleTap(soundEnabled);
    if (hasMp4Video && videoRef.current) {
      stopSpeaking();
      videoRef.current.currentTime = 0;
      void videoRef.current.play().catch(() => {});
      return;
    }
    setElapsed(0);
    endedRef.current = false;
    setIsPlayingPlaceholder(true);
  };

  return (
    <div
      className="rounded-3xl border-2 overflow-hidden bg-white shadow-[0_8px_24px_rgba(30,41,59,0.06)]"
      style={{ borderColor: scene.borderColor }}
    >
      {/* Stage: Real MP4 video when available, or local placeholder illustration + Rafiq mascot */}
      <div
        className="relative w-full min-h-[250px] md:min-h-[290px] flex flex-col justify-between p-4 md:p-6"
        style={{ backgroundColor: scene.softBg }}
      >
        {/* Top Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 z-10">
          <span
            className="px-3.5 py-1.5 rounded-full text-xs md:text-sm font-extrabold text-white shadow-sm inline-flex items-center gap-1.5"
            style={{ backgroundColor: scene.accentColor }}
          >
            <Film className="w-3.5 h-3.5" />
            <span>{scene.badgeLabel}</span>
          </span>

          <button
            type="button"
            onClick={() => {
              playGentleTap(soundEnabled);
              speakArabic(scene.narrationText, soundEnabled);
            }}
            aria-label="استمع لقصة المشهد"
            className="min-h-[44px] px-4 rounded-full bg-white hover:bg-[#F8FAFC] text-[#1E293B] border border-[#E2E8F0] shadow-sm inline-flex items-center gap-1.5 text-xs md:text-sm font-extrabold transition-colors"
          >
            <Volume2 className="w-4 h-4 text-[#4A90E2]" />
            <span>استمع للسرد</span>
          </button>
        </div>

        {hasMp4Video && candidateVideoUrl ? (
          <div className="my-3 rounded-2xl overflow-hidden bg-[#0F172A] border border-[#CBD5E1]">
            <video
              ref={videoRef}
              src={candidateVideoUrl}
              controls
              playsInline
              preload="metadata"
              onPlay={() => {
                stopSpeaking();
                setIsVideoPlaying(true);
              }}
              onPause={() => setIsVideoPlaying(false)}
              onEnded={() => {
                setIsVideoPlaying(false);
                onPlaybackEnded?.();
              }}
              onError={() => {
                setIsVideoPlaying(false);
                setVideoFailed(true);
              }}
              className="w-full aspect-video max-h-[380px] object-contain mx-auto bg-[#0F172A]"
            />
          </div>
        ) : (
          <div className="my-4 flex flex-col sm:flex-row items-center justify-center gap-5 md:gap-8">
            <div className="flex flex-col items-center gap-1.5 shrink-0">
              <RafiqMascotPose
                pose={activePose}
                size={128}
                className="transition-transform duration-500 ease-out"
              />
            </div>

            <div className="flex items-center justify-center rounded-3xl bg-white/90 border border-[#E2E8F0] p-4 shadow-sm min-h-[152px] min-w-[210px]">
              <SceneVisualIllustration visualType={scene.visualType} isSolved={isChallengeSolved} />
            </div>
          </div>
        )}

        {/* Honest placeholder illustration caption when MP4 video isn't uploaded yet */}
        {!hasMp4Video && (
          <div className="flex justify-center">
            <span className="text-[11px] font-bold text-[#64748B] bg-white/80 border border-[#E2E8F0] rounded-full px-3 py-1">
              رسم توضيحي محلي · جاهز لإضافة ملف فيديو MP4 لاحقاً
            </span>
          </div>
        )}
      </div>

      {/* Calm Playback Bar (shared for real MP4 video and placeholder illustration) */}
      <div className="px-4 py-3.5 bg-[#F8FAFC] border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleTogglePlay}
            className="min-h-[44px] px-5 rounded-full bg-[#4A90E2] hover:bg-[#3B7FD0] text-white text-sm font-extrabold inline-flex items-center gap-1.5 transition-colors"
          >
            {(hasMp4Video ? isVideoPlaying : isPlayingPlaceholder) ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4 fill-white" />
            )}
            <span>
              {hasMp4Video
                ? isVideoPlaying
                  ? 'إيقاف مؤقت'
                  : 'تشغيل الفيديو'
                : isPlayingPlaceholder
                  ? 'إيقاف مؤقت'
                  : 'تشغيل المشهد'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleReplayClip}
            className="min-h-[44px] min-w-[44px] px-4 rounded-full bg-white hover:bg-[#F1F5F9] border border-[#CBD5E1] text-[#1E293B] inline-flex items-center justify-center gap-1.5 text-sm font-extrabold transition-colors"
            aria-label={hasMp4Video ? 'إعادة الفيديو' : 'إعادة عرض المشهد'}
          >
            <RotateCcw className="w-4 h-4" />
            <span>{hasMp4Video ? 'إعادة الفيديو' : 'إعادة'}</span>
          </button>
        </div>

        {!hasMp4Video && (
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
        )}
      </div>
    </div>
  );
};
