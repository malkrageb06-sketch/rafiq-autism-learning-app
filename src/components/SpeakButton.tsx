import React, { useEffect, useState } from 'react';
import { Volume2 } from 'lucide-react';
import {
  speak,
  stopAllSpeech,
  subscribeSpeechStatus,
  type SpeechLanguage,
} from '../services/speechService';

export interface SpeakButtonProps {
  text: string;
  lang?: SpeechLanguage;
  label?: string;
  ariaLabel?: string;
  enabled?: boolean;
  rate?: number;
  variant?: 'icon' | 'pill';
  size?: 'sm' | 'md';
  stopPropagation?: boolean;
  className?: string;
  toggleOnActive?: boolean;
}

export const SpeakButton: React.FC<SpeakButtonProps> = ({
  text,
  lang,
  label,
  ariaLabel,
  enabled = true,
  rate,
  variant = 'icon',
  size = 'sm',
  stopPropagation = false,
  className = '',
  toggleOnActive = true,
}) => {
  const [isSpeakingThis, setIsSpeakingThis] = useState(false);

  const normalized = (text || '').trim();

  useEffect(() => {
    return subscribeSpeechStatus((snapshot) => {
      setIsSpeakingThis(
        Boolean(snapshot.isPlaying && snapshot.activeText && snapshot.activeText === normalized)
      );
    });
  }, [normalized]);

  if (!normalized) return null;

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (stopPropagation) {
      e.stopPropagation();
    }
    if (toggleOnActive && isSpeakingThis) {
      stopAllSpeech();
      return;
    }
    void speak(normalized, {
      lang,
      enabled,
      rate,
    });
  };

  const sizeClasses =
    variant === 'pill'
      ? size === 'md'
        ? 'px-3.5 py-2 text-sm gap-2 rounded-full'
        : 'px-3 py-1.5 text-xs gap-1.5 rounded-full'
      : size === 'md'
        ? 'w-10 h-10 rounded-full'
        : 'w-8 h-8 rounded-full';

  const iconSize = size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5';

  const stateClasses = isSpeakingThis
    ? 'bg-[#1D70B8] text-white border-[#1D70B8] shadow-sm'
    : 'bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D70B8] border-[#BFDBFE]';

  const accessibleLabel =
    ariaLabel || label || (lang === 'en' ? `Listen to ${normalized}` : 'استمع للنطق');

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={accessibleLabel}
      aria-pressed={isSpeakingThis}
      title={accessibleLabel}
      className={`inline-flex items-center justify-center shrink-0 border font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D70B8] focus-visible:ring-offset-1 ${sizeClasses} ${stateClasses} ${className}`}
    >
      <Volume2 className={`${iconSize} ${isSpeakingThis ? 'animate-pulse' : ''}`} />
      {variant === 'pill' && <span>{label || (lang === 'en' ? 'Listen' : 'استمع')}</span>}
    </button>
  );
};
