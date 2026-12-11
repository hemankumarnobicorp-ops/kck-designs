import { useId, type MouseEvent } from 'react';
import kckLogo from '../assets/kck-logo.png';
import type { SignatureDish } from '../data/signatureDishes';

interface SignatureCard3DProps {
  dish: SignatureDish;
  tiltDeg: number;
  isFlipped: boolean;
  onToggleFlip: () => void;
}

/**
 * Tactile wooden clothespin pinching the Polaroid top margin onto the coir rope.
 */
function WoodenClip() {
  const gradId = useId();
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-7 left-1/2 z-30 -translate-x-1/2 select-none drop-shadow-[0_6px_8px_rgba(51,41,31,0.34)]"
    >
      <svg width="24" height="44" viewBox="0 0 24 44" fill="none">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="24" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9A6D42" />
            <stop offset="32%" stopColor="#D6AD7B" />
            <stop offset="68%" stopColor="#BD8F5E" />
            <stop offset="100%" stopColor="#7C532E" />
          </linearGradient>
        </defs>
        {/* Top split prongs */}
        <path
          d="M5 3.5C5 1.8 6.4 0.5 8.1 0.5H10.6V17H5V3.5Z"
          fill={`url(#${gradId})`}
          stroke="#6A4524"
          strokeWidth="0.6"
        />
        <path
          d="M13.4 0.5H15.9C17.6 0.5 19 1.8 19 3.5V17H13.4V0.5Z"
          fill={`url(#${gradId})`}
          stroke="#6A4524"
          strokeWidth="0.6"
        />
        {/* Metallic spring clasp wrapping center */}
        <rect x="3.5" y="16" width="17" height="4.5" rx="1.4" fill="#6D6459" />
        <rect x="4.5" y="17.1" width="15" height="1.5" rx="0.75" fill="#B5ABA0" opacity="0.6" />
        {/* Lower clamping jaws grabbing card border */}
        <path
          d="M5 20.5H19L17.4 41.2C17.3 42.3 16.4 43 15.3 43H8.7C7.6 43 6.7 42.3 6.6 41.2L5 20.5Z"
          fill={`url(#${gradId})`}
          stroke="#6A4524"
          strokeWidth="0.6"
        />
        {/* Vertical grain line & shadow under tip */}
        <line x1="12" y1="21" x2="12" y2="41.5" stroke="#5A391C" strokeOpacity="0.45" strokeWidth="1" />
      </svg>
    </div>
  );
}

/**
 * Physical hanging Polaroid food card:
 * Displays authentic Kerala dish photograph framed in textured cream Polaroid stock on Front,
 * and smoothly flips 180deg along its vertical axis on touch/click to reveal
 * culinary notes, category, and editable sample price on the Back.
 */
export function SignatureCard3D({
  dish,
  tiltDeg,
  isFlipped,
  onToggleFlip,
}: SignatureCard3DProps) {
  const handlePointerMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty('--glow-x', `${x.toFixed(1)}%`);
    e.currentTarget.style.setProperty('--glow-y', `${y.toFixed(1)}%`);
  };

  // Straightens upright smoothly when flipped so back description is effortlessly readable
  const activeRotate = isFlipped ? 0 : tiltDeg;

  return (
    <div
      className={`relative origin-top transition-[transform,z-index] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isFlipped ? 'z-30' : 'z-10 hover:z-20'
      }`}
      style={{
        transform: `rotate(${activeRotate}deg) ${isFlipped ? 'scale(1.04)' : ''}`,
      }}
    >
      <WoodenClip />

      <button
        type="button"
        onClick={onToggleFlip}
        onMouseMove={handlePointerMove}
        aria-pressed={isFlipped}
        aria-label={`${dish.name} — ${dish.price}. Touch or click card to turn over.`}
        className="group kck-perspective-stage relative block h-[272px] w-[158px] cursor-pointer rounded-[6px] bg-transparent text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#873F2D] sm:h-[296px] sm:w-[196px] lg:h-[298px] lg:w-[174px] xl:h-[318px] xl:w-[208px] 2xl:h-[332px] 2xl:w-[224px]"
      >
        <div
          className="kck-preserve-3d relative h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
          style={{
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
        >
          {/* ================= FRONT FACE: POLAROID PHOTOGRAPH ================= */}
          <div className="kck-face polaroid-card-shadow absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[6px] border border-[#D8C5A8]/90 bg-[#FAF6EE] p-2.5 pt-5 sm:p-3 sm:pt-5">
            {/* Soft warm daylight hover sheen */}
            <div
              aria-hidden="true"
              className="kck-card-sheen pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />

            {/* Authentic original square photograph */}
            <div className="relative aspect-square w-full overflow-hidden rounded-[2px] border border-[#D8C5A8]/75 bg-[#33291F]/5 shadow-[inset_0_0_12px_rgba(51,41,31,0.14)]">
              <img
                src={dish.image}
                alt={dish.imageAlt}
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                draggable={false}
              />
            </div>

            {/* Classic Polaroid wide bottom chin caption */}
            <div className="relative z-10 flex flex-1 flex-col justify-end pt-1.5">
              <div className="flex items-center justify-between gap-1">
                <p className="text-[8px] font-semibold uppercase tracking-[0.16em] text-[#526044] sm:text-[8.5px]">
                  No. {dish.number}
                </p>
                <span className="shrink-0 rounded-full border border-[#D8C5A8] bg-[#F2EDE3] px-1.5 py-0.5 text-[7.5px] font-medium uppercase tracking-wider text-[#873F2D]">
                  Flip ↻
                </span>
              </div>
              <h3 className="mt-0.5 whitespace-nowrap font-serif text-[14.5px] font-semibold leading-tight text-[#33291F] sm:text-[16.5px] lg:text-[15.5px] xl:text-[17.5px]">
                {dish.shortTitle}
              </h3>
            </div>
          </div>

          {/* ================= REVERSE FACE: RECIPE STORY & SAMPLE PRICE ================= */}
          <div className="kck-face-back polaroid-card-shadow absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[6px] border border-[#B18A55]/75 bg-[#FAF6EE] p-3 pt-5 sm:p-3.5 sm:pt-5 xl:p-4 xl:pt-6">
            {/* Inner subtle heritage frame hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-1.5 rounded-[3px] border border-[#D8C5A8]/65"
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[6.8px] font-semibold uppercase tracking-[0.07em] text-[#526044] sm:text-[7.5px] xl:text-[8px] xl:tracking-[0.11em]">
                  {dish.category}
                </span>
                <span className="shrink-0 whitespace-nowrap rounded-full border border-[#D8C5A8] bg-[#F2EDE3] px-1.5 py-0.5 text-[8px] font-bold text-[#873F2D] sm:text-[8.5px]">
                  {dish.number}/05
                </span>
              </div>

              <h3 className="mt-1.5 font-serif text-[14px] font-bold leading-[1.08] tracking-tight text-[#33291F] sm:text-[16px] xl:text-[18px]">
                {dish.name}
              </h3>

              <div className="my-1.5 flex items-center gap-1.5 xl:my-2" aria-hidden="true">
                <span className="h-px flex-1 bg-[#B18A55]/45" />
                <span className="h-1 w-1 rotate-45 bg-[#873F2D]" />
                <span className="h-px flex-1 bg-[#B18A55]/45" />
              </div>

              <p className="text-[10px] leading-[1.36] text-[#655647] sm:text-[10.5px] xl:text-[11.5px] xl:leading-[1.45]">
                {dish.description}
              </p>
            </div>

            <div className="relative z-10 border-t border-[#D8C5A8]/80 pt-1.5 xl:pt-2">
              <div className="flex items-end justify-between gap-1.5">
                <div className="min-w-0">
                  <p className="truncate text-[7px] font-medium uppercase tracking-[0.12em] text-[#655647] sm:text-[7.5px]">
                    {dish.priceLabel}
                  </p>
                  <p className="mt-0.5 font-serif text-base font-bold leading-none text-[#873F2D] sm:text-lg xl:text-xl">
                    {dish.price}
                  </p>
                </div>

                <div className="shrink-0 rounded-md border border-[#B18A55]/45 bg-[#041821] px-1 py-0.5">
                  <img
                    src={kckLogo}
                    alt=""
                    className="h-3 w-auto object-contain xl:h-3.5"
                    draggable={false}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </button>
    </div>
  );
}
