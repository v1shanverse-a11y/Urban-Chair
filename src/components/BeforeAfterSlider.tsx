import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import type { GalleryItem } from '../config/salonConfig';

interface BeforeAfterSliderProps {
  item: GalleryItem;
}

/**
 * Draggable & keyboard-accessible before-and-after comparison slider.
 * Renders clearly labelled placeholder surfaces until real client photos are added.
 */
export function BeforeAfterSlider({ item }: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(8, Math.min(92, rawPct));
    setPosition(Math.round(clamped));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(8, p - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(92, p + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(10);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(90);
    }
  };

  return (
    <article className="card-lift bg-[#F5EFE3] border border-[#0E0E0E]/12 overflow-hidden">
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label={`Before and after comparison for ${item.title}`}
        aria-valuemin={8}
        aria-valuemax={92}
        aria-valuenow={position}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="relative aspect-[4/3] w-full select-none touch-none cursor-ew-resize overflow-hidden focus-visible:outline-2 focus-visible:outline-[#C9A45C] focus-visible:outline-offset-[-2px]"
      >
        {/* AFTER Layer (full base, warm cream surface) */}
        <div className="absolute inset-0 bg-[#EDE4D3] flex flex-col items-center justify-center p-6 text-center">
          <div className="absolute inset-4 border border-[#C9A45C]/35 pointer-events-none" />
          <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#7D5E22]">
            After Photo Placeholder
          </span>
          <p className="font-display text-2xl sm:text-3xl text-[#0E0E0E] mt-2 leading-tight">
            {item.title}
          </p>
          <span className="mt-3 text-xs text-[#4A453B] font-mono">
            {item.afterFileLabel}
          </span>
          <span className="absolute top-3.5 right-3.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#0E0E0E] bg-[#F5EFE3]/90 px-2.5 py-1 border border-[#0E0E0E]/12">
            After
          </span>
        </div>

        {/* BEFORE Layer (clipped cleanly using clip-path) */}
        <div
          className="absolute inset-0 bg-[#171614] text-[#F5EFE3] flex flex-col items-center justify-center p-6 text-center"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <div className="absolute inset-4 border border-[#C9A45C]/35 pointer-events-none" />
          <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#C9A45C]">
            Before Photo Placeholder
          </span>
          <p className="font-display text-2xl sm:text-3xl text-[#F5EFE3] mt-2 leading-tight">
            {item.title}
          </p>
          <span className="mt-3 text-xs text-[#F5EFE3]/70 font-mono">
            {item.beforeFileLabel}
          </span>
          <span className="absolute top-3.5 left-3.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#F5EFE3] bg-[#0E0E0E]/85 px-2.5 py-1 border border-[#C9A45C]/30">
            Before
          </span>
        </div>

        {/* Divider Line & Handle */}
        <div
          className="absolute inset-y-0 w-px bg-[#C9A45C] pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0E0E0E] border border-[#C9A45C] text-[#C9A45C] flex items-center justify-center shadow-md">
            <MoveHorizontal className="w-4 h-4" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Caption Row */}
      <div className="p-5 flex flex-col gap-1 border-t border-[#0E0E0E]/10 bg-[#F5EFE3]">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-xl font-medium text-[#0E0E0E]">
            {item.title}
          </h3>
          <span className="text-xs text-[#4A453B] shrink-0">
            {item.category}
          </span>
        </div>
        <p className="text-xs text-[#4A453B] leading-relaxed">
          {item.caption}
        </p>
      </div>
    </article>
  );
}
