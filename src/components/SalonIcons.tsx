import type { ServiceIconKey } from '../config/salonConfig';

interface IconProps {
  className?: string;
}

export function ScissorsIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="6.2" cy="7" r="2.7" />
      <circle cx="6.2" cy="17" r="2.7" />
      <path d="M8.5 8.5 20.5 17.5" />
      <path d="M8.5 15.5 20.5 6.5" />
      <circle cx="12.6" cy="12" r="0.65" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function CombIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 17.5 17.5 4a2.2 2.2 0 0 1 3.1 3.1L7.1 20.6A2.2 2.2 0 0 1 4 17.5Z" />
      <path d="m7.5 14 2.4 2.4" />
      <path d="m9.9 11.6 2.4 2.4" />
      <path d="m12.3 9.2 2.4 2.4" />
      <path d="m14.7 6.8 2.4 2.4" />
    </svg>
  );
}

export function RazorIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 7.5h16a1 1 0 0 1 1 1V11a1.5 1.5 0 0 1-1.5 1.5H4.5A1.5 1.5 0 0 1 3 11V8.5a1 1 0 0 1 1-1Z" />
      <path d="M6 10h12" />
      <path d="M12 12.5V20" />
      <path d="M9.5 20h5" />
    </svg>
  );
}

export function MirrorIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3.5c3.6 0 6.5 3.1 6.5 7 0 3.8-2.9 6.9-6.5 6.9s-6.5-3.1-6.5-6.9c0-3.9 2.9-7 6.5-7Z" />
      <path d="M9.2 7.5c.8-1 1.8-1.5 2.8-1.5" />
      <path d="M12 17.4v3.4" />
      <path d="M8.5 20.8h7" />
    </svg>
  );
}

export function BrushIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7.5 19.5c2.2-1.8 3.6-4.2 3.8-6.8l2-6.2a1.8 1.8 0 0 1 3.4 1.1l-2 6.2c-.8 2.4-2.8 4.4-5.4 5.7" />
      <path d="M11.1 12.2 15 13.5" />
      <path d="M7.5 19.5c-1.8.8-3.4.3-4.1-1.1 1.2-.2 2.1-.9 2.9-2.2 1-1.6 2.5-2.8 4.5-3.1" />
    </svg>
  );
}

export function ServiceCategoryIcon({
  icon,
  className = 'w-5 h-5',
}: {
  icon: ServiceIconKey;
  className?: string;
}) {
  switch (icon) {
    case 'scissors':
      return <ScissorsIcon className={className} />;
    case 'comb':
      return <CombIcon className={className} />;
    case 'razor':
      return <RazorIcon className={className} />;
    case 'mirror':
      return <MirrorIcon className={className} />;
    case 'brush':
      return <BrushIcon className={className} />;
  }
}

/**
 * Gold line emblem of a minimalist salon chair with animated scissors above it.
 * Used exclusively inside the opening curtain animation.
 */
export function ChairScissorsEmblem() {
  return (
    <svg
      viewBox="0 0 120 120"
      className="w-24 h-24 sm:w-28 sm:h-28 text-[#C9A45C]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Animated Scissors Pair */}
      <g transform="translate(24, 6)">
        <g className="scissor-blade-top">
          <circle cx="14" cy="18" r="5" />
          <path d="M18.5 20.5 54 31" />
        </g>
        <g className="scissor-blade-bottom">
          <circle cx="14" cy="34" r="5" />
          <path d="M18.5 31.5 54 21" />
        </g>
        <circle cx="36" cy="26" r="1.4" fill="currentColor" stroke="none" />
      </g>

      {/* Salon Chair Line Drawing */}
      <path
        className="svg-draw-line"
        d="M44 48h32c3 0 5 2 5 5v20H39V53c0-3 2-5 5-5Z"
      />
      <path className="svg-draw-line" d="M32 69h10m36 0h10" />
      <path className="svg-draw-line" d="M36 73h48v7a3 3 0 0 1-3 3H39a3 3 0 0 1-3-3v-7Z" />
      <path className="svg-draw-line" d="M60 83v18" />
      <path className="svg-draw-line" d="M44 101h32" />
      <path className="svg-draw-line" d="M45 83l-5 11h40l-5-11" />
    </svg>
  );
}
