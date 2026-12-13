import React from 'react';
import { LifeSkillVisualKey } from '../data/lifeSkillsData';

interface LifeSkillIllustrationProps {
  visualKey: LifeSkillVisualKey;
  size?: number;
  className?: string;
}

/**
 * Calm, close-up, high-contrast SVG illustrations for daily living skills.
 * Zero flashing elements and minimal background distractions for autism-friendly clarity.
 */
export const LifeSkillIllustration: React.FC<LifeSkillIllustrationProps> = ({
  visualKey,
  size = 132,
  className = '',
}) => {
  const w = size;
  const h = Math.round(size * 0.8);

  switch (visualKey) {
    // -------------------------------------------------------------------------
    // 1. SCHOOL BAG
    // -------------------------------------------------------------------------
    case 'bag-books':
      return (
        <svg width={w} height={h} viewBox="0 0 180 144" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="8" width="164" height="128" rx="22" fill="#EFF6FF" />
          {/* Open backpack outline */}
          <rect x="44" y="34" width="92" height="92" rx="22" fill="#60A5FA" stroke="#2563EB" strokeWidth="3" />
          <path d="M56 34C56 22 72 16 90 16C108 16 124 22 124 34" stroke="#2563EB" strokeWidth="5" strokeLinecap="round" />
          {/* Two clean books sliding inside */}
          <rect x="58" y="42" width="28" height="58" rx="5" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.5" />
          <line x1="65" y1="52" x2="79" y2="52" stroke="#CA8A04" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="92" y="38" width="30" height="62" rx="5" fill="#4CAF50" stroke="#15803D" strokeWidth="2.5" />
          <line x1="99" y1="50" x2="114" y2="50" stroke="#DCFCE7" strokeWidth="2.5" strokeLinecap="round" />
          {/* Gentle downward arrow */}
          <path d="M90 18V33M83 27L90 34L97 27" stroke="#1D4ED8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'bag-pencilcase':
      return (
        <svg width={w} height={h} viewBox="0 0 180 144" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="8" width="164" height="128" rx="22" fill="#EFF6FF" />
          {/* Pencil case */}
          <rect x="34" y="60" width="112" height="44" rx="14" fill="#F59E0B" stroke="#B45309" strokeWidth="3" />
          <line x1="36" y1="74" x2="144" y2="74" stroke="#FEF3C7" strokeWidth="3" strokeDasharray="5 4" />
          {/* Pencil & Ruler */}
          <rect x="52" y="30" width="14" height="42" rx="3" fill="#4A90E2" stroke="#1E40AF" strokeWidth="2.2" />
          <polygon points="52,30 59,20 66,30" fill="#FDE68A" stroke="#1E40AF" strokeWidth="2" />
          <rect x="80" y="26" width="16" height="46" rx="3" fill="#E5534B" stroke="#991B1B" strokeWidth="2.2" />
          <rect x="110" y="34" width="18" height="36" rx="4" fill="#4CAF50" stroke="#166534" strokeWidth="2.2" />
        </svg>
      );

    case 'bag-lunch':
      return (
        <svg width={w} height={h} viewBox="0 0 180 144" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="8" width="164" height="128" rx="22" fill="#F0FDF4" />
          {/* Lunchbox */}
          <rect x="30" y="54" width="76" height="54" rx="14" fill="#4CAF50" stroke="#166534" strokeWidth="3" />
          <rect x="38" y="64" width="60" height="10" rx="5" fill="#BBF7D0" />
          <circle cx="68" cy="90" r="9" fill="#FEF08A" />
          {/* Water bottle */}
          <rect x="118" y="42" width="32" height="66" rx="10" fill="#38BDF8" stroke="#0369A1" strokeWidth="3" />
          <rect x="125" y="28" width="18" height="14" rx="4" fill="#0284C7" />
          <line x1="126" y1="68" x2="142" y2="68" stroke="#E0F2FE" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'bag-zip':
      return (
        <svg width={w} height={h} viewBox="0 0 180 144" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="8" width="164" height="128" rx="22" fill="#EFF6FF" />
          {/* Closed neat backpack */}
          <rect x="48" y="32" width="84" height="94" rx="24" fill="#4A90E2" stroke="#1E40AF" strokeWidth="3" />
          <path d="M64 32C64 20 76 14 90 14C104 14 116 20 116 32" stroke="#1E40AF" strokeWidth="5" strokeLinecap="round" />
          {/* Front pocket */}
          <rect x="62" y="72" width="56" height="38" rx="12" fill="#93C5FD" stroke="#1E40AF" strokeWidth="2.5" />
          {/* Zipper pull */}
          <line x1="56" y1="54" x2="124" y2="54" stroke="#E2E8F0" strokeWidth="4" strokeDasharray="4 4" />
          <rect x="108" y="48" width="14" height="18" rx="4" fill="#FFC107" stroke="#B45309" strokeWidth="2" />
          {/* Checkmark */}
          <circle cx="90" cy="91" r="11" fill="#4CAF50" />
          <path d="M84 91L88 95L96 87" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    // -------------------------------------------------------------------------
    // 2. SANDWICH
    // -------------------------------------------------------------------------
    case 'sandwich-wash':
      return (
        <svg width={w} height={h} viewBox="0 0 180 144" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="8" width="164" height="128" rx="22" fill="#E0F2FE" />
          {/* Faucet */}
          <path d="M54 32H88C98 32 104 38 104 48V54H90V44H54V32Z" fill="#64748B" />
          {/* Water stream */}
          <path d="M97 58C92 68 92 78 97 86C102 78 102 68 97 58Z" fill="#38BDF8" />
          {/* Clean hands + soap bubbles */}
          <rect x="52" y="88" width="38" height="22" rx="11" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
          <rect x="88" y="88" width="38" height="22" rx="11" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
          <circle cx="68" cy="78" r="8" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="2" />
          <circle cx="85" cy="70" r="6" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="2" />
          <circle cx="116" cy="76" r="7" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="2" />
        </svg>
      );

    case 'sandwich-bread1':
      return (
        <svg width={w} height={h} viewBox="0 0 180 144" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="8" width="164" height="128" rx="22" fill="#FFFBEB" />
          {/* Clean plate */}
          <ellipse cx="90" cy="96" rx="64" ry="26" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          <ellipse cx="90" cy="96" rx="46" ry="17" fill="#F8FAFC" />
          {/* First slice of bread */}
          <path
            d="M58 68C58 54 72 46 90 46C108 46 122 54 122 68V94C122 99 118 102 113 102H67C62 102 58 99 58 94V68Z"
            fill="#FDE68A"
            stroke="#D97706"
            strokeWidth="3.5"
          />
          <path
            d="M65 70C65 60 76 54 90 54C104 54 115 60 115 70V92H65V70Z"
            fill="#FEF9C3"
          />
        </svg>
      );

    case 'sandwich-fill':
      return (
        <svg width={w} height={h} viewBox="0 0 180 144" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="8" width="164" height="128" rx="22" fill="#F0FDF4" />
          {/* Plate & Bread base */}
          <ellipse cx="90" cy="102" rx="62" ry="22" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          <rect x="54" y="78" width="72" height="22" rx="8" fill="#FDE68A" stroke="#D97706" strokeWidth="3" />
          {/* Cheese slice */}
          <polygon points="48,74 132,74 124,86 56,86" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />
          {/* Cucumber slices */}
          <circle cx="68" cy="64" r="14" fill="#4CAF50" stroke="#166534" strokeWidth="2.5" />
          <circle cx="68" cy="64" r="8" fill="#DCFCE7" />
          <circle cx="110" cy="64" r="14" fill="#4CAF50" stroke="#166534" strokeWidth="2.5" />
          <circle cx="110" cy="64" r="8" fill="#DCFCE7" />
        </svg>
      );

    case 'sandwich-bread2':
      return (
        <svg width={w} height={h} viewBox="0 0 180 144" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="8" width="164" height="128" rx="22" fill="#F0FDF4" />
          <ellipse cx="90" cy="108" rx="62" ry="20" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          {/* Bottom bread */}
          <rect x="52" y="86" width="76" height="18" rx="7" fill="#FDE68A" stroke="#D97706" strokeWidth="3" />
          {/* Cheese & Veggie layers */}
          <rect x="50" y="78" width="80" height="9" rx="4" fill="#FACC15" />
          <rect x="54" y="70" width="72" height="9" rx="4" fill="#4CAF50" />
          {/* Top bread slice */}
          <path
            d="M52 54C52 44 68 38 90 38C112 38 128 44 128 54V69H52V54Z"
            fill="#FDE68A"
            stroke="#D97706"
            strokeWidth="3.5"
          />
          {/* Happy star */}
          <path d="M142 32L145 39L152 42L145 45L142 52L139 45L132 42L139 39L142 32Z" fill="#FFC107" />
        </svg>
      );

    // -------------------------------------------------------------------------
    // 3. SHOELACES
    // -------------------------------------------------------------------------
    case 'shoe-foot':
      return (
        <svg width={w} height={h} viewBox="0 0 180 144" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="8" width="164" height="128" rx="22" fill="#FFFBEB" />
          {/* Clean Sneaker */}
          <path
            d="M36 96C36 80 48 64 66 64H96L122 80C138 82 146 90 146 102V110H36V96Z"
            fill="#4A90E2"
            stroke="#1E40AF"
            strokeWidth="3"
          />
          <rect x="34" y="106" width="114" height="12" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          {/* Two loose laces ready in hands */}
          <path d="M78 66C68 48 56 44 46 52" stroke="#F59E0B" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M92 66C102 48 114 44 124 52" stroke="#E5534B" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="46" cy="52" r="5" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
          <circle cx="124" cy="52" r="5" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
        </svg>
      );

    case 'shoe-cross':
      return (
        <svg width={w} height={h} viewBox="0 0 180 144" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="8" width="164" height="128" rx="22" fill="#FFFBEB" />
          {/* Close-up shoe tongue */}
          <rect x="46" y="70" width="88" height="52" rx="18" fill="#60A5FA" stroke="#1E40AF" strokeWidth="3" />
          {/* Big clear X cross */}
          <path d="M56 36L124 94" stroke="#F59E0B" strokeWidth="7" strokeLinecap="round" />
          <path d="M124 36L56 94" stroke="#E5534B" strokeWidth="7" strokeLinecap="round" />
          {/* Center knot circle */}
          <circle cx="90" cy="65" r="7" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        </svg>
      );

    case 'shoe-loops':
      return (
        <svg width={w} height={h} viewBox="0 0 180 144" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="8" width="164" height="128" rx="22" fill="#FFFBEB" />
          {/* Shoe base */}
          <rect x="46" y="82" width="88" height="40" rx="16" fill="#60A5FA" stroke="#1E40AF" strokeWidth="3" />
          {/* Two clear bunny ears loops */}
          <path
            d="M84 82C62 80 42 56 54 38C64 26 84 48 84 82Z"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="6.5"
            strokeLinejoin="round"
          />
          <path
            d="M96 82C118 80 138 56 126 38C116 26 96 48 96 82Z"
            fill="none"
            stroke="#E5534B"
            strokeWidth="6.5"
            strokeLinejoin="round"
          />
          <circle cx="90" cy="82" r="8" fill="#1E40AF" />
        </svg>
      );

    case 'shoe-tie':
      return (
        <svg width={w} height={h} viewBox="0 0 180 144" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="8" width="164" height="128" rx="22" fill="#F0FDF4" />
          {/* Finished neat sneaker with bow */}
          <path
            d="M36 98C36 82 48 68 66 68H96L122 82C138 84 146 92 146 102V110H36V98Z"
            fill="#4A90E2"
            stroke="#1E40AF"
            strokeWidth="3"
          />
          <rect x="34" y="106" width="114" height="12" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          {/* Tidy bow knot */}
          <ellipse cx="72" cy="58" rx="16" ry="9" transform="rotate(-18 72 58)" fill="none" stroke="#F59E0B" strokeWidth="5" />
          <ellipse cx="102" cy="58" rx="16" ry="9" transform="rotate(18 102 58)" fill="none" stroke="#E5534B" strokeWidth="5" />
          <circle cx="87" cy="60" r="6" fill="#4CAF50" />
          {/* Checkmark badge */}
          <circle cx="142" cy="34" r="13" fill="#4CAF50" />
          <path d="M136 34L140 38L148 30" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
};
