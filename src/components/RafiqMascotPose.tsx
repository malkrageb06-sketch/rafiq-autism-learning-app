import React from 'react';

export type RafiqPose = 'welcome' | 'teaching' | 'thinking' | 'pointing' | 'celebrating';

interface RafiqMascotPoseProps {
  pose?: RafiqPose;
  size?: number;
  className?: string;
}

/**
 * Renders the existing Rafiq robot mascot in five expressive, autism-friendly poses
 * matching the official RafiqCompanionAvatar visual design.
 */
export const RafiqMascotPose: React.FC<RafiqMascotPoseProps> = ({
  pose = 'welcome',
  size = 120,
  className = '',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 132 132"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={`شخصية رفيق بوضعية ${
        pose === 'welcome'
          ? 'الترحيب'
          : pose === 'teaching'
          ? 'التعليم'
          : pose === 'thinking'
          ? 'التفكير'
          : pose === 'pointing'
          ? 'الإشارة'
          : 'الاحتفال'
      }`}
    >
      {/* Calm circular halo matching RafiqCompanionAvatar */}
      <circle cx="66" cy="66" r="60" fill="#E8F2FC" />
      <circle cx="66" cy="66" r="50" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="2.5" />

      {/* Celebratory stars around Rafiq when celebrating */}
      {pose === 'celebrating' && (
        <>
          <path
            d="M24 34L26.5 39.5L32 42L26.5 44.5L24 50L21.5 44.5L16 42L21.5 39.5L24 34Z"
            fill="#FFC107"
          />
          <path
            d="M108 32L110.5 37.5L116 40L110.5 42.5L108 48L105.5 42.5L100 40L105.5 37.5L108 32Z"
            fill="#4CAF50"
          />
          <circle cx="34" cy="24" r="3" fill="#4A90E2" />
          <circle cx="98" cy="24" r="3" fill="#FFC107" />
        </>
      )}

      {/* Gentle thought bubbles when thinking */}
      {pose === 'thinking' && (
        <>
          <circle cx="100" cy="40" r="3" fill="#93C5FD" />
          <circle cx="107" cy="31" r="4.5" fill="#BFDBFE" />
          <circle cx="115" cy="21" r="7.5" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="2" />
          <text x="115" y="24" textAnchor="middle" fill="#4A90E2" fontSize="9" fontWeight="800">
            ؟
          </text>
        </>
      )}

      {/* Antenna */}
      <line x1="66" y1="22" x2="66" y2="33" stroke="#4A90E2" strokeWidth="4" strokeLinecap="round" />
      <circle cx="66" cy="20" r="5.5" fill={pose === 'celebrating' ? '#4CAF50' : '#FFC107'} />

      {/* Left Arm (viewer's left) */}
      {pose === 'welcome' && (
        <g>
          <path
            d="M42 84C31 80 25 71 23 61"
            stroke="#93C5FD"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <circle cx="22" cy="58" r="5.5" fill="#FFC107" />
        </g>
      )}
      {pose === 'celebrating' && (
        <g>
          <path
            d="M42 84C31 74 26 60 25 49"
            stroke="#93C5FD"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <circle cx="25" cy="46" r="5.5" fill="#FFC107" />
        </g>
      )}
      {pose === 'teaching' && (
        <g>
          <path
            d="M42 86C34 88 29 94 27 101"
            stroke="#93C5FD"
            strokeWidth="7.5"
            strokeLinecap="round"
          />
          {/* Small teaching tablet/book */}
          <rect x="16" y="88" width="18" height="20" rx="4" fill="#EFF6FF" stroke="#4A90E2" strokeWidth="2.5" />
          <line x1="21" y1="95" x2="29" y2="95" stroke="#4A90E2" strokeWidth="2" strokeLinecap="round" />
          <line x1="21" y1="100" x2="27" y2="100" stroke="#4CAF50" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {pose === 'thinking' && (
        <g>
          <path
            d="M42 87C33 90 29 97 29 104"
            stroke="#93C5FD"
            strokeWidth="7.5"
            strokeLinecap="round"
          />
          <circle cx="29" cy="105" r="4.5" fill="#60A5FA" />
        </g>
      )}
      {pose === 'pointing' && (
        <g>
          <path
            d="M42 84C31 82 22 79 14 76"
            stroke="#93C5FD"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <circle cx="13" cy="76" r="5" fill="#FFC107" />
        </g>
      )}

      {/* Right Arm (viewer's right) */}
      {pose === 'welcome' && (
        <g>
          <path
            d="M90 84C101 80 107 71 109 61"
            stroke="#93C5FD"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <circle cx="110" cy="58" r="5.5" fill="#FFC107" />
        </g>
      )}
      {pose === 'celebrating' && (
        <g>
          <path
            d="M90 84C101 74 106 60 107 49"
            stroke="#93C5FD"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <circle cx="107" cy="46" r="5.5" fill="#FFC107" />
        </g>
      )}
      {pose === 'teaching' && (
        <g>
          <path
            d="M90 84C99 79 105 71 108 63"
            stroke="#93C5FD"
            strokeWidth="7.5"
            strokeLinecap="round"
          />
          {/* Pointer wand */}
          <line x1="108" y1="63" x2="118" y2="48" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <circle cx="119" cy="46" r="3.5" fill="#FFC107" />
        </g>
      )}
      {pose === 'thinking' && (
        <g>
          {/* Hand touching chin thoughtfully */}
          <path
            d="M90 86C99 84 95 73 83 72"
            stroke="#93C5FD"
            strokeWidth="7.5"
            strokeLinecap="round"
          />
          <circle cx="81" cy="72" r="5" fill="#FFC107" />
        </g>
      )}
      {pose === 'pointing' && (
        <g>
          <path
            d="M90 87C99 90 103 97 103 104"
            stroke="#93C5FD"
            strokeWidth="7.5"
            strokeLinecap="round"
          />
          <circle cx="103" cy="105" r="4.5" fill="#60A5FA" />
        </g>
      )}

      {/* Side Ears */}
      <rect x="30" y="48" width="7" height="17" rx="3.5" fill="#93C5FD" />
      <rect x="95" y="48" width="7" height="17" rx="3.5" fill="#93C5FD" />

      {/* Friendly Robot Head (exact Rafiq colors) */}
      <rect x="37" y="34" width="58" height="45" rx="18" fill="#4A90E2" />

      {/* Face Screen */}
      <rect x="44" y="42" width="44" height="27" rx="10" fill="#EFF6FF" />

      {/* Eyes by Pose */}
      {pose === 'celebrating' ? (
        <>
          <path
            d="M52 54C54 49.5 58 49.5 60 54"
            stroke="#1E293B"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M72 54C74 49.5 78 49.5 80 54"
            stroke="#1E293B"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </>
      ) : pose === 'thinking' ? (
        <>
          <circle cx="56" cy="51" r="3.8" fill="#1E293B" />
          <circle cx="76" cy="51" r="3.8" fill="#1E293B" />
          <circle cx="57.2" cy="49.5" r="1.2" fill="#FFFFFF" />
          <circle cx="77.2" cy="49.5" r="1.2" fill="#FFFFFF" />
        </>
      ) : (
        <>
          <circle cx="56" cy="53" r="4" fill="#1E293B" />
          <circle cx="76" cy="53" r="4" fill="#1E293B" />
          <circle cx="57.2" cy="51.5" r="1.3" fill="#FFFFFF" />
          <circle cx="77.2" cy="51.5" r="1.3" fill="#FFFFFF" />
        </>
      )}

      {/* Mouth by Pose */}
      {pose === 'celebrating' ? (
        <path
          d="M57 59C61 65 71 65 75 59"
          stroke="#16A34A"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      ) : pose === 'thinking' ? (
        <path d="M60 61C63 59.5 69 59.5 72 61" stroke="#4A90E2" strokeWidth="2.8" strokeLinecap="round" />
      ) : (
        <path d="M58 60C61 64 71 64 74 60" stroke="#4A90E2" strokeWidth="3" strokeLinecap="round" />
      )}

      {/* Shoulders / Torso */}
      <path d="M44 96C44 84 53 80 66 80C79 80 88 84 88 96V104C88 106 86 108 83 108H49C46 108 44 106 44 104V96Z" fill="#60A5FA" />
      <circle cx="66" cy="94" r="5" fill="#4CAF50" />
    </svg>
  );
};
