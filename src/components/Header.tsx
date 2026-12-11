import { Pause, Play } from 'lucide-react';
import kckLogo from '../assets/kck-logo.png';
import { SHOWCASE_BRAND } from '../data/menu';

interface HeaderProps {
  activeIndex: number;
  total: number;
  autoPlay: boolean;
  onToggleAutoPlay: () => void;
}

/**
 * Restrained top bar featuring the authentic Kappa Chakka Kandhari logo,
 * a reliable Play/Pause 3-second auto-cycle toggle, and current plate counter.
 */
export function Header({
  activeIndex,
  total,
  autoPlay,
  onToggleAutoPlay,
}: HeaderProps) {
  const currentNum = String(activeIndex + 1).padStart(2, '0');
  const totalNum = String(total).padStart(2, '0');

  return (
    <header className="relative z-20 flex items-center justify-between gap-3 px-4 pt-3.5 pb-1.5 sm:px-8 lg:px-12 lg:pt-5">
      <div className="flex items-center gap-3 sm:gap-4">
        <div className="inline-flex shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#B18A55]/55 bg-[#041821] px-2.5 py-1 shadow-[0_10px_24px_-12px_rgba(51,41,31,0.34)]">
          <img
            src={kckLogo}
            alt={SHOWCASE_BRAND.brandName}
            className="h-9 w-auto select-none object-contain sm:h-11"
            draggable={false}
          />
        </div>

        <p className="hidden text-[10px] font-medium uppercase tracking-[0.24em] text-[#655647] sm:block">
          {SHOWCASE_BRAND.subtitle} · {SHOWCASE_BRAND.menuLabel}
        </p>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={onToggleAutoPlay}
          aria-pressed={autoPlay}
          aria-label={autoPlay ? 'Pause 3 second automatic rotation' : 'Play 3 second automatic rotation'}
          className={`inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
            autoPlay
              ? 'border-[#873F2D] bg-[#873F2D] text-[#F2EDE3] shadow-[0_8px_18px_-8px_rgba(135,63,45,0.45)]'
              : 'border-[#D8C5A8] bg-[#FAF6EE]/90 text-[#33291F] hover:border-[#873F2D] hover:text-[#873F2D]'
          }`}
        >
          {autoPlay ? (
            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Play className="h-3.5 w-3.5 text-[#526044]" aria-hidden="true" />
          )}
          <span>{autoPlay ? 'Pause · 3s' : 'Play · 3s'}</span>
        </button>

        <div
          className="flex shrink-0 items-baseline gap-1 whitespace-nowrap rounded-full border border-[#D8C5A8]/80 bg-[#FAF6EE]/75 px-3 py-1.5 text-xs tracking-widest text-[#655647] sm:px-3.5"
          aria-label={`Dish ${activeIndex + 1} of ${total}`}
        >
          <span className="font-semibold text-[#873F2D]">{currentNum}</span>
          <span className="text-[#B18A55]">/</span>
          <span>{totalNum}</span>
        </div>
      </div>
    </header>
  );
}
