import { motion } from 'framer-motion';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { DishItem } from '../data/menu';
import { PlateImage } from './PlateImage';

interface DishSelectorProps {
  dishes: DishItem[];
  activeIndex: number;
  variant?: 'bottom' | 'side';
  onSelect: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
}

/**
 * Circular dish selector rendered alongside the active plate on mobile/tablet
 * (so transitions stay visible without scrolling) and horizontally at the bottom
 * on laptop and monitor screens.
 */
export function DishSelector({
  dishes,
  activeIndex,
  variant = 'bottom',
  onSelect,
  onPrev,
  onNext,
}: DishSelectorProps) {
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const activeBtn = itemRefs.current[activeIndex];
    if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
      activeBtn.scrollIntoView({
        behavior: 'smooth',
        inline: 'nearest',
        block: 'nearest',
      });
    }
  }, [activeIndex]);

  if (variant === 'side') {
    return (
      <nav
        aria-label="Signature dishes selector"
        className="relative z-20 flex shrink-0 flex-col items-center gap-1.5"
      >
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous dish"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D8C5A8] bg-[#FAF6EE]/95 text-[#33291F] shadow-sm transition-colors duration-200 hover:border-[#873F2D] hover:text-[#873F2D] sm:h-10 sm:w-10"
        >
          <ChevronUp className="h-4 w-4" aria-hidden="true" />
        </button>

        <div
          className="no-scrollbar flex max-h-[222px] flex-col items-center gap-1.5 overflow-y-auto px-2.5 py-1.5 sm:max-h-[248px] sm:gap-2 sm:py-2 md:max-h-[328px]"
          role="tablist"
          aria-orientation="vertical"
          aria-label="Choose a dish"
        >
          {dishes.map((dish, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={dish.id}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`${dish.number} ${dish.name}`}
                onClick={() => onSelect(index)}
                className={`group relative flex shrink-0 items-center justify-center rounded-full p-1 transition-transform duration-200 ${
                  isActive ? 'scale-105' : 'opacity-80 hover:scale-105 hover:opacity-100'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-dish-ring-side"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-[#873F2D] ring-offset-2 ring-offset-[#F2EDE3]"
                    aria-hidden="true"
                  />
                )}

                <PlateImage
                  src={dish.image}
                  alt=""
                  crop={dish.plateCrop}
                  className="thumb-plate-shadow h-10 w-10 sm:h-11 sm:w-11 md:h-12 md:w-12"
                />

                <span
                  className={`absolute -top-0.5 -right-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[9px] font-bold tracking-tight transition-colors ${
                    isActive
                      ? 'bg-[#873F2D] text-[#F2EDE3]'
                      : 'border border-[#D8C5A8] bg-[#F2EDE3] text-[#655647]'
                  }`}
                >
                  {dish.number}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onNext}
          aria-label="Next dish"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D8C5A8] bg-[#FAF6EE]/95 text-[#33291F] shadow-sm transition-colors duration-200 hover:border-[#873F2D] hover:text-[#873F2D] sm:h-10 sm:w-10"
        >
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </button>
      </nav>
    );
  }

  return (
    <nav
      aria-label="Signature dishes selector"
      className="relative z-20 mx-auto w-full max-w-5xl px-4 pb-5 pt-2 sm:px-8 lg:pb-6"
    >
      <div className="flex items-center justify-center gap-2 sm:gap-4">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous dish"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D8C5A8] bg-[#FAF6EE]/90 text-[#33291F] transition-colors duration-200 hover:border-[#873F2D] hover:bg-[#FAF6EE] hover:text-[#873F2D]"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <div
          className="no-scrollbar flex items-center gap-2.5 overflow-x-auto px-2 py-2 sm:gap-3.5 md:justify-center"
          role="tablist"
          aria-label="Choose a dish"
        >
          {dishes.map((dish, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={dish.id}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`${dish.number} ${dish.name}`}
                onClick={() => onSelect(index)}
                className={`group relative flex shrink-0 flex-col items-center rounded-2xl px-2.5 py-2 transition-all duration-300 ${
                  isActive
                    ? 'bg-[#FAF6EE]/95 shadow-[0_12px_28px_-12px_rgba(135,63,45,0.28)]'
                    : 'hover:bg-[#FAF6EE]/60'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-dish-ring-bottom"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="pointer-events-none absolute inset-0 rounded-2xl border border-[#873F2D]/65"
                    aria-hidden="true"
                  />
                )}

                <div className="relative">
                  <div
                    className={`rounded-full p-0.5 transition-transform duration-300 ${
                      isActive
                        ? 'scale-105 ring-2 ring-[#873F2D] ring-offset-2 ring-offset-[#F2EDE3]'
                        : 'opacity-80 group-hover:scale-105 group-hover:opacity-100 group-hover:ring-1 group-hover:ring-[#B18A55]'
                    }`}
                  >
                    <PlateImage
                      src={dish.image}
                      alt=""
                      crop={dish.plateCrop}
                      className="thumb-plate-shadow h-12 w-12 sm:h-14 sm:w-14"
                    />
                  </div>

                  <span
                    className={`absolute -top-1 -right-1 flex h-5 min-w-[20px] items-center justify-center rounded-full px-1 text-[10px] font-bold tracking-tight transition-colors ${
                      isActive
                        ? 'bg-[#873F2D] text-[#F2EDE3]'
                        : 'border border-[#D8C5A8] bg-[#F2EDE3] text-[#655647]'
                    }`}
                  >
                    {dish.number}
                  </span>
                </div>

                <span
                  className={`mt-2 max-w-[96px] truncate text-[11px] font-medium transition-colors ${
                    isActive ? 'text-[#33291F]' : 'text-[#655647] group-hover:text-[#33291F]'
                  }`}
                >
                  {dish.shortName}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onNext}
          aria-label="Next dish"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D8C5A8] bg-[#FAF6EE]/90 text-[#33291F] transition-colors duration-200 hover:border-[#873F2D] hover:bg-[#FAF6EE] hover:text-[#873F2D]"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
