import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Film,
  HardDriveDownload,
  Pause,
  Play,
  RotateCcw,
  Trash2,
  Upload,
  Volume2,
} from 'lucide-react';
import { LifeSkillModule, LifeSkillStep } from '../data/lifeSkillsData';
import { RafiqMascotPose } from './RafiqMascotPose';
import { LifeSkillIllustration } from './LifeSkillIllustration';
import {
  deleteLifeSkillVideoRecord,
  loadLifeSkillVideoRecord,
  saveLifeSkillVideoBlob,
} from '../utils/offlineStorage';
import { playGentleTap, speakArabic, stopSpeaking } from '../utils/audio';

interface LifeSkillVideoPlayerProps {
  module: LifeSkillModule;
  currentStep: LifeSkillStep;
  soundEnabled: boolean;
  speechRate: number;
  onVideoSavedChange?: () => void;
}

export const LifeSkillVideoPlayer: React.FC<LifeSkillVideoPlayerProps> = ({
  module,
  currentStep,
  soundEnabled,
  speechRate,
  onVideoSavedChange,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [savedVideoUrl, setSavedVideoUrl] = useState<string | null>(null);
  const [savedFileName, setSavedFileName] = useState<string | null>(null);
  const [staticVideoFailed, setStaticVideoFailed] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isNarratingStep, setIsNarratingStep] = useState(false);
  const [uploadFeedback, setUploadFeedback] = useState<string | null>(null);

  // Load any locally saved MP4 file from IndexedDB for offline playback
  useEffect(() => {
    let active = true;
    let createdUrl: string | null = null;

    setStaticVideoFailed(false);
    setIsVideoPlaying(false);
    setUploadFeedback(null);

    void (async () => {
      const record = await loadLifeSkillVideoRecord(module.id);
      if (!active) return;

      if (record?.blob) {
        createdUrl = URL.createObjectURL(record.blob);
        setSavedVideoUrl(createdUrl);
        setSavedFileName(record.fileName);
      } else {
        setSavedVideoUrl(null);
        setSavedFileName(null);
      }
    })();

    return () => {
      active = false;
      if (createdUrl) {
        URL.revokeObjectURL(createdUrl);
      }
    };
  }, [module.id]);

  const activeVideoSrc =
    savedVideoUrl ?? (!staticVideoFailed && module.defaultVideoPath ? module.defaultVideoPath : null);

  const handleTogglePlayVideo = () => {
    playGentleTap(soundEnabled);
    const el = videoRef.current;
    if (!el) return;

    if (el.paused) {
      void el.play().catch(() => {});
    } else {
      el.pause();
    }
  };

  const handleReplayVideo = () => {
    playGentleTap(soundEnabled);
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = 0;
    void el.play().catch(() => {});
  };

  const handleToggleStepNarration = () => {
    playGentleTap(soundEnabled);
    if (isNarratingStep) {
      stopSpeaking();
      setIsNarratingStep(false);
      return;
    }
    setIsNarratingStep(true);
    speakArabic(currentStep.narrationText, soundEnabled, { rate: speechRate });
  };

  const handleReplayStep = () => {
    playGentleTap(soundEnabled);
    if (activeVideoSrc && videoRef.current) {
      videoRef.current.currentTime = 0;
      void videoRef.current.play().catch(() => {});
    }
    setIsNarratingStep(true);
    speakArabic(currentStep.narrationText, soundEnabled, { rate: speechRate });
  };

  useEffect(() => {
    setIsNarratingStep(false);
  }, [currentStep.id]);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const isMp4 =
      file.type === 'video/mp4' ||
      file.name.toLowerCase().endsWith('.mp4') ||
      file.type.startsWith('video/');
    if (!isMp4) {
      setUploadFeedback('يرجى اختيار ملف فيديو بصيغة MP4 صالحة.');
      return;
    }

    const ok = await saveLifeSkillVideoBlob(module.id, file.name, file);
    if (!ok) {
      setUploadFeedback('تعذر حفظ الفيديو محلياً على هذا المتصفح.');
      return;
    }

    if (savedVideoUrl) {
      URL.revokeObjectURL(savedVideoUrl);
    }
    const nextUrl = URL.createObjectURL(file);
    setSavedVideoUrl(nextUrl);
    setSavedFileName(file.name);
    setUploadFeedback('تم حفظ ملف الفيديو محلياً ويعمل الآن بدون إنترنت!');
    onVideoSavedChange?.();
  };

  const handleRemoveSavedVideo = async () => {
    playGentleTap(soundEnabled);
    await deleteLifeSkillVideoRecord(module.id);
    if (savedVideoUrl) {
      URL.revokeObjectURL(savedVideoUrl);
    }
    setSavedVideoUrl(null);
    setSavedFileName(null);
    setIsVideoPlaying(false);
    setUploadFeedback('تمت إزالة ملف الفيديو المحفوظ.');
    onVideoSavedChange?.();
  };

  return (
    <div
      className="rounded-3xl border-2 overflow-hidden bg-white shadow-[0_8px_24px_rgba(30,41,59,0.06)]"
      style={{ borderColor: module.borderColor }}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="video/mp4,.mp4"
        onChange={(e) => void handleFileChange(e)}
        className="hidden"
        aria-label="رفع ملف فيديو MP4"
      />

      {/* Video Stage: Actual MP4 Video OR Honest Placeholder Slot */}
      <div className="p-4 md:p-6 space-y-4" style={{ backgroundColor: module.softBg }}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs md:text-sm font-extrabold text-[#1E293B]">
            <Film className="w-4 h-4 text-[#4A90E2] shrink-0" />
            <span>{module.videoPlaceholderTitle}</span>
          </div>

          <button
            type="button"
            onClick={handleToggleStepNarration}
            aria-label="استمع لشرح الخطوة"
            className="min-h-[44px] px-4 rounded-full bg-white hover:bg-[#F8FAFC] text-[#1E293B] border border-[#CBD5E1] shadow-sm inline-flex items-center gap-2 text-xs md:text-sm font-extrabold transition-colors"
          >
            <Volume2 className="w-4 h-4 text-[#4A90E2]" />
            <span>{isNarratingStep ? 'إيقاف الصوت' : 'استمع للشرح'}</span>
          </button>
        </div>

        {activeVideoSrc ? (
          <div className="rounded-2xl overflow-hidden bg-[#0F172A] border border-[#CBD5E1]">
            <video
              ref={videoRef}
              src={activeVideoSrc}
              controls
              playsInline
              preload="metadata"
              onPlay={() => setIsVideoPlaying(true)}
              onPause={() => setIsVideoPlaying(false)}
              onEnded={() => setIsVideoPlaying(false)}
              onError={() => {
                if (!savedVideoUrl) {
                  setStaticVideoFailed(true);
                }
              }}
              className="w-full max-h-[320px] object-contain mx-auto"
            />
          </div>
        ) : (
          <div className="rounded-2xl bg-white/95 border-2 border-dashed border-[#93C5FD] p-5 md:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5 md:gap-8">
              <RafiqMascotPose pose={currentStep.rafiqPose} size={118} className="shrink-0" />
              <LifeSkillIllustration visualKey={currentStep.visualKey} size={160} />
            </div>

            <div className="text-center space-y-1.5">
              <div className="text-sm md:text-base font-extrabold text-[#1E293B]">
                مكان مخصص للفيديو التعليمي (MP4)
              </div>
              <p className="text-xs md:text-sm font-medium text-[#475569] max-w-xl mx-auto">
                {module.videoPlaceholderNotes}
              </p>
              <p className="text-xs font-bold text-[#64748B]">
                لم يُرفع ملف فيديو MP4 بعد — يمكنك إضافة ملف الفيديو الآن ليعمل دون إنترنت، أو المتابعة بالبطاقات والشرح الصوتي.
              </p>
            </div>
          </div>
        )}

        {uploadFeedback && (
          <div className="rounded-2xl bg-[#DCFCE7] border border-[#86EFAC] px-4 py-2.5 text-xs md:text-sm font-bold text-[#166534] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{uploadFeedback}</span>
          </div>
        )}
      </div>

      {/* Controls Bar: Pause, Replay, Upload / Offline Status */}
      <div className="px-4 py-3.5 bg-[#F8FAFC] border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {activeVideoSrc ? (
            <>
              <button
                type="button"
                onClick={handleTogglePlayVideo}
                className="min-h-[44px] px-4 rounded-full bg-[#4A90E2] hover:bg-[#3B7FD0] text-white text-sm font-extrabold inline-flex items-center gap-1.5 transition-colors"
              >
                {isVideoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                <span>{isVideoPlaying ? 'إيقاف مؤقت' : 'تشغيل الفيديو'}</span>
              </button>

              <button
                type="button"
                onClick={handleReplayVideo}
                className="min-h-[44px] px-4 rounded-full bg-white hover:bg-[#F1F5F9] border border-[#CBD5E1] text-[#1E293B] text-sm font-extrabold inline-flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>إعادة الفيديو</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={handleToggleStepNarration}
                className="min-h-[44px] px-4 rounded-full bg-[#4A90E2] hover:bg-[#3B7FD0] text-white text-sm font-extrabold inline-flex items-center gap-1.5 transition-colors"
              >
                {isNarratingStep ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                <span>{isNarratingStep ? 'إيقاف مؤقت' : 'تشغيل الشرح'}</span>
              </button>

              <button
                type="button"
                onClick={handleReplayStep}
                className="min-h-[44px] px-4 rounded-full bg-white hover:bg-[#F1F5F9] border border-[#CBD5E1] text-[#1E293B] text-sm font-extrabold inline-flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>إعادة الخطوة</span>
              </button>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {savedVideoUrl && savedFileName && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#166534]">
              <HardDriveDownload className="w-4 h-4" />
              <span className="max-w-[140px] truncate">{savedFileName}</span>
            </span>
          )}

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[44px] px-4 rounded-full bg-white hover:bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D70B8] text-xs md:text-sm font-extrabold inline-flex items-center gap-1.5 transition-colors"
          >
            <Upload className="w-4 h-4" />
            <span>{savedVideoUrl ? 'تغيير ملف MP4' : 'رفع ملف فيديو MP4'}</span>
          </button>

          {savedVideoUrl && (
            <button
              type="button"
              onClick={() => void handleRemoveSavedVideo()}
              aria-label="حذف ملف الفيديو المحفوظ"
              className="min-h-[44px] min-w-[44px] px-3 rounded-full bg-white hover:bg-[#FEF2F2] border border-[#FECACA] text-[#DC2626] inline-flex items-center justify-center transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
