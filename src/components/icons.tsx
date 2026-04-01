interface IconProps {
  className?: string;
  size?: number;
}

export function WebDevIcon({ className, size = 64 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Browser window frame */}
      <rect x="4" y="8" width="56" height="44" rx="4" stroke="#28C1DF" strokeWidth="2.5" fill="none" />
      {/* Title bar */}
      <line x1="4" y1="18" x2="60" y2="18" stroke="#28C1DF" strokeWidth="2" />
      {/* Window dots */}
      <circle cx="12" cy="13" r="2" fill="#FF4627" />
      <circle cx="19" cy="13" r="2" fill="#28C1DF" />
      <circle cx="26" cy="13" r="2" fill="#28C1DF" opacity="0.4" />
      {/* Code brackets inside browser */}
      <path d="M20 28L13 35L20 42" stroke="#FF4627" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M44 28L51 35L44 42" stroke="#FF4627" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Forward slash */}
      <line x1="36" y1="25" x2="28" y2="45" stroke="#28C1DF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      {/* Cursor blink line */}
      <line x1="32" y1="55" x2="32" y2="60" stroke="#FF4627" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

export function AIIcon({ className, size = 64 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Central node */}
      <circle cx="32" cy="32" r="6" fill="#28C1DF" />
      <circle cx="32" cy="32" r="9" stroke="#28C1DF" strokeWidth="1.5" opacity="0.3" />
      {/* Outer nodes */}
      <circle cx="14" cy="14" r="4" fill="#FF4627" />
      <circle cx="50" cy="14" r="4" fill="#FF4627" />
      <circle cx="14" cy="50" r="4" fill="#FF4627" />
      <circle cx="50" cy="50" r="4" fill="#FF4627" />
      <circle cx="32" cy="6" r="3" fill="#28C1DF" opacity="0.6" />
      <circle cx="32" cy="58" r="3" fill="#28C1DF" opacity="0.6" />
      <circle cx="6" cy="32" r="3" fill="#28C1DF" opacity="0.6" />
      <circle cx="58" cy="32" r="3" fill="#28C1DF" opacity="0.6" />
      {/* Connection lines */}
      <line x1="18" y1="17" x2="27" y2="27" stroke="#FF4627" strokeWidth="1.5" opacity="0.5" />
      <line x1="46" y1="17" x2="37" y2="27" stroke="#FF4627" strokeWidth="1.5" opacity="0.5" />
      <line x1="18" y1="47" x2="27" y2="37" stroke="#FF4627" strokeWidth="1.5" opacity="0.5" />
      <line x1="46" y1="47" x2="37" y2="37" stroke="#FF4627" strokeWidth="1.5" opacity="0.5" />
      <line x1="32" y1="9" x2="32" y2="23" stroke="#28C1DF" strokeWidth="1.5" opacity="0.35" />
      <line x1="32" y1="41" x2="32" y2="55" stroke="#28C1DF" strokeWidth="1.5" opacity="0.35" />
      <line x1="9" y1="32" x2="23" y2="32" stroke="#28C1DF" strokeWidth="1.5" opacity="0.35" />
      <line x1="41" y1="32" x2="55" y2="32" stroke="#28C1DF" strokeWidth="1.5" opacity="0.35" />
      {/* Inner pulse ring */}
      <circle cx="32" cy="32" r="15" stroke="#FF4627" strokeWidth="1" strokeDasharray="4 3" opacity="0.3" />
    </svg>
  );
}

export function SupportIcon({ className, size = 64 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Shield outline */}
      <path
        d="M32 4L8 16V32C8 46 18 56 32 60C46 56 56 46 56 32V16L32 4Z"
        stroke="#28C1DF"
        strokeWidth="2.5"
        fill="none"
      />
      {/* Inner shield glow */}
      <path
        d="M32 10L14 19V32C14 43 22 51 32 54C42 51 50 43 50 32V19L32 10Z"
        fill="#28C1DF"
        opacity="0.08"
      />
      {/* Gear in center */}
      <circle cx="32" cy="32" r="7" stroke="#FF4627" strokeWidth="2" fill="none" />
      <circle cx="32" cy="32" r="3" fill="#FF4627" />
      {/* Gear teeth */}
      <line x1="32" y1="22" x2="32" y2="25" stroke="#FF4627" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="32" y1="39" x2="32" y2="42" stroke="#FF4627" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="22" y1="32" x2="25" y2="32" stroke="#FF4627" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="39" y1="32" x2="42" y2="32" stroke="#FF4627" strokeWidth="2.5" strokeLinecap="round" />
      {/* Diagonal gear teeth */}
      <line x1="24.9" y1="24.9" x2="27" y2="27" stroke="#FF4627" strokeWidth="2" strokeLinecap="round" />
      <line x1="37" y1="37" x2="39.1" y2="39.1" stroke="#FF4627" strokeWidth="2" strokeLinecap="round" />
      <line x1="39.1" y1="24.9" x2="37" y2="27" stroke="#FF4627" strokeWidth="2" strokeLinecap="round" />
      <line x1="27" y1="37" x2="24.9" y2="39.1" stroke="#FF4627" strokeWidth="2" strokeLinecap="round" />
      {/* Circular arrows around shield */}
      <path d="M20 8L16 12L12 8" stroke="#28C1DF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.4" />
      <path d="M52 8L48 12L44 8" stroke="#28C1DF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.4" />
    </svg>
  );
}

export function ConsultingIcon({ className, size = 64 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Compass outer ring */}
      <circle cx="32" cy="32" r="26" stroke="#28C1DF" strokeWidth="2" fill="none" />
      <circle cx="32" cy="32" r="22" stroke="#28C1DF" strokeWidth="1" opacity="0.2" />
      {/* Compass cardinal ticks */}
      <line x1="32" y1="6" x2="32" y2="12" stroke="#28C1DF" strokeWidth="2" strokeLinecap="round" />
      <line x1="32" y1="52" x2="32" y2="58" stroke="#28C1DF" strokeWidth="2" strokeLinecap="round" />
      <line x1="6" y1="32" x2="12" y2="32" stroke="#28C1DF" strokeWidth="2" strokeLinecap="round" />
      <line x1="52" y1="32" x2="58" y2="32" stroke="#28C1DF" strokeWidth="2" strokeLinecap="round" />
      {/* Compass needle — north (red) */}
      <path d="M32 14L28 32H36L32 14Z" fill="#FF4627" />
      {/* Compass needle — south (blue dim) */}
      <path d="M32 50L28 32H36L32 50Z" fill="#28C1DF" opacity="0.35" />
      {/* Center dot */}
      <circle cx="32" cy="32" r="3" fill="#FF4627" />
      {/* Bracket accents at corners */}
      <path d="M12 12L16 12L16 16" stroke="#FF4627" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.4" />
      <path d="M52 12L48 12L48 16" stroke="#FF4627" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.4" />
      <path d="M12 52L16 52L16 48" stroke="#FF4627" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.4" />
      <path d="M52 52L48 52L48 48" stroke="#FF4627" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.4" />
    </svg>
  );
}

// Map service slugs to icon components
export const serviceIcons: Record<string, React.ComponentType<IconProps>> = {
  "web-development": WebDevIcon,
  "ai-integration": AIIcon,
  "ongoing-support": SupportIcon,
  "consulting": ConsultingIcon,
};
