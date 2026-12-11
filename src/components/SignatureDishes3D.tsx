import { RotateCcw } from 'lucide-react';
import { useId, useState } from 'react';
import {
  SIGNATURE_DISHES,
  SIGNATURE_SECTION_COPY,
  type SignatureDish,
} from '../data/signatureDishes';
import { SignatureCard3D } from './SignatureCard3D';

interface HangingSlot {
  dish: SignatureDish;
  /** Progress along rope [0..1] controlling exact horizontal & catenary sag placement */
  t: number;
  tiltDeg: number;
}

interface HangingRopeTierProps {
  slots: HangingSlot[];
  /** Peak downward sag inside viewBox="0 0 1200 165" (anchors fixed at y=32) */
  sagY?: number;
  ropeCssHeight?: number;
  stageMinHeightClass: string;
  flippedMap: Record<string, boolean>;
  onToggleFlip: (id: string) => void;
}

const ROPE_X0 = 36;
const ROPE_X1 = 1164;
const ROPE_ANCHOR_Y = 32;
const ROPE_VIEWBOX_H = 165;

/**
 * Computes exact coordinates along the quadratic Bezier rope `M 36 32 Q 600 sagY 1164 32`.
 */
function ropePointAt(t: number, sagY: number, ropeCssHeight: number) {
  const xSvg = ROPE_X0 + (ROPE_X1 - ROPE_X0) * t;
  const xPct = (xSvg / 1200) * 100;
  const ySvg =
    ROPE_ANCHOR_Y * (1 - t) * (1 - t) + sagY * 2 * t * (1 - t) + ROPE_ANCHOR_Y * t * t;
  const topPx = (ySvg / ROPE_VIEWBOX_H) * ropeCssHeight;
  return { xPct, topPx };
}

/**
 * Reusable draped coir-rope tier with knotted end loops, wall shadow, and clothespinned Polaroids.
 */
function HangingRopeTier({
  slots,
  sagY = 170,
  ropeCssHeight = 148,
  stageMinHeightClass,
  flippedMap,
  onToggleFlip,
}: HangingRopeTierProps) {
  const filterId = useId();
  const pathD = `M ${ROPE_X0} ${ROPE_ANCHOR_Y} Q 600 ${sagY} ${ROPE_X1} ${ROPE_ANCHOR_Y}`;

  return (
    <div className={`relative w-full ${stageMinHeightClass}`}>
      {/* Draped twisted Kerala coir rope with knotted loops and subtle wall shadow */}
      <svg
        viewBox={`0 0 1200 ${ROPE_VIEWBOX_H}`}
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-0 w-full overflow-visible"
        style={{ height: `${ropeCssHeight}px` }}
      >
        <defs>
          <filter id={filterId} x="-5%" y="-10%" width="110%" height="150%">
            <feDropShadow dx="0" dy="10" stdDeviation="4" floodColor="#33291F" floodOpacity="0.18" />
          </filter>
        </defs>

        <g filter={`url(#${filterId})`}>
          {/* Left anchor knot & hanging tail */}
          <ellipse
            cx={ROPE_X0 - 4}
            cy={ROPE_ANCHOR_Y - 5}
            rx="14"
            ry="10"
            fill="none"
            stroke="#946F40"
            strokeWidth="6.5"
          />
          <path
            d={`M ${ROPE_X0 - 15} ${ROPE_ANCHOR_Y + 2} Q ${ROPE_X0 - 24} ${ROPE_ANCHOR_Y + 18} ${ROPE_X0 - 16} ${ROPE_ANCHOR_Y + 26}`}
            fill="none"
            stroke="#7C5A31"
            strokeWidth="4.5"
            strokeLinecap="round"
          />

          {/* Right anchor knot & hanging tail */}
          <ellipse
            cx={ROPE_X1 + 4}
            cy={ROPE_ANCHOR_Y - 5}
            rx="14"
            ry="10"
            fill="none"
            stroke="#946F40"
            strokeWidth="6.5"
          />
          <path
            d={`M ${ROPE_X1 + 15} ${ROPE_ANCHOR_Y + 2} Q ${ROPE_X1 + 24} ${ROPE_ANCHOR_Y + 18} ${ROPE_X1 + 16} ${ROPE_ANCHOR_Y + 26}`}
            fill="none"
            stroke="#7C5A31"
            strokeWidth="4.5"
            strokeLinecap="round"
          />

          {/* Base natural coir strand */}
          <path
            d={pathD}
            fill="none"
            stroke="#9A7445"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Helical woven fiber highlight */}
          <path
            d={pathD}
            fill="none"
            stroke="#D6B07B"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray="10 7"
          />
          {/* Deep twist groove */}
          <path
            d={pathD}
            fill="none"
            stroke="#6C4C27"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="5 12"
            strokeDashoffset="4"
          />
        </g>
      </svg>

      {/* Hanging Polaroids clipped squarely onto their exact rope coordinates */}
      {slots.map(({ dish, t, tiltDeg }) => {
        const { xPct, topPx } = ropePointAt(t, sagY, ropeCssHeight);
        return (
          <div
            key={dish.id}
            className="absolute -translate-x-1/2"
            style={{
              left: `${xPct.toFixed(2)}%`,
              top: `${Math.round(topPx + 8)}px`,
            }}
          >
            <SignatureCard3D
              dish={dish}
              tiltDeg={tiltDeg}
              isFlipped={Boolean(flippedMap[dish.id])}
              onToggleFlip={() => onToggleFlip(dish.id)}
            />
          </div>
        );
      })}
    </div>
  );
}

/**
 * Five Signature Dishes section positioned beneath the main menu showcase:
 * Uses the exact same warm ivory (#F2EDE3) KCK canvas with five Polaroid dish cards
 * clipped by wooden clothespins to a draped knotted coir rope.
 * Touching or clicking any Polaroid physically flips it to show the recipe story & price.
 */
export function SignatureDishes3D() {
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setFlippedMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const anyFlipped = Object.values(flippedMap).some(Boolean);
  const resetAll = () => setFlippedMap({});

  const desktopSlots: HangingSlot[] = [
    { dish: SIGNATURE_DISHES[0], t: 0.085, tiltDeg: 11.4 },
    { dish: SIGNATURE_DISHES[1], t: 0.2925, tiltDeg: 5.8 },
    { dish: SIGNATURE_DISHES[2], t: 0.5, tiltDeg: 0 },
    { dish: SIGNATURE_DISHES[3], t: 0.7075, tiltDeg: -5.8 },
    { dish: SIGNATURE_DISHES[4], t: 0.915, tiltDeg: -11.4 },
  ];

  const tabletTopSlots: HangingSlot[] = [
    { dish: SIGNATURE_DISHES[0], t: 0.19, tiltDeg: 7 },
    { dish: SIGNATURE_DISHES[1], t: 0.5, tiltDeg: 0 },
    { dish: SIGNATURE_DISHES[2], t: 0.81, tiltDeg: -7 },
  ];
  const tabletBottomSlots: HangingSlot[] = [
    { dish: SIGNATURE_DISHES[3], t: 0.33, tiltDeg: 4.5 },
    { dish: SIGNATURE_DISHES[4], t: 0.67, tiltDeg: -4.5 },
  ];

  const mobileRow1: HangingSlot[] = [
    { dish: SIGNATURE_DISHES[0], t: 0.245, tiltDeg: 4.5 },
    { dish: SIGNATURE_DISHES[1], t: 0.755, tiltDeg: -4.5 },
  ];
  const mobileRow2: HangingSlot[] = [
    { dish: SIGNATURE_DISHES[2], t: 0.245, tiltDeg: 4.5 },
    { dish: SIGNATURE_DISHES[3], t: 0.755, tiltDeg: -4.5 },
  ];
  const mobileRow3: HangingSlot[] = [
    { dish: SIGNATURE_DISHES[4], t: 0.5, tiltDeg: 0 },
  ];

  return (
    <section
      id="signature-dishes-showcase"
      aria-label="Kappa Chakka Kandhari Five Signature Dishes Hanging Gallery"
      className="relative overflow-x-clip bg-[#F2EDE3] pt-10 pb-16 text-[#33291F] sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Matching warm ivory wall texture + soft afternoon sunlit warmth echoing top webpage */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Diagonal gentle warm daylight wash */}
        <div
          className="absolute inset-y-0 left-[10%] w-[52%] -skew-x-6 bg-gradient-to-b from-[#FAF6EE]/80 via-[#FAF6EE]/35 to-transparent"
        />
        {/* Subtle sandstone & muted Kerala sage ambient curves matching top webpage */}
        <div className="absolute -top-24 right-[-8%] h-[420px] w-[420px] rounded-full bg-[#D8C5A8]/28 blur-3xl" />
        <div className="absolute -bottom-24 left-[-6%] h-[380px] w-[380px] rounded-full bg-[#526044]/10 blur-3xl" />
      </div>

      {/* Subtle architectural divider separating the menu turntable from the Polaroid wall */}
      <div
        aria-hidden="true"
        className="relative z-10 mx-auto mb-10 flex max-w-[1280px] items-center gap-4 px-4 sm:px-8 lg:mb-12 lg:px-12"
      >
        <span className="h-px flex-1 bg-[#D8C5A8]/85" />
        <span className="h-1.5 w-1.5 rotate-45 bg-[#B18A55]" />
        <span className="h-px flex-1 bg-[#D8C5A8]/85" />
      </div>

      {/* Section Introduction matching master prompt typography & KCK colors */}
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)]">
          <div>
            <div className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#873F2D]" aria-hidden="true" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#526044]">
                {SIGNATURE_SECTION_COPY.eyebrow}
              </p>
            </div>
            <h2 className="mt-2 font-serif text-[clamp(2.3rem,4.4vw,4rem)] font-medium leading-[0.98] tracking-tight text-[#33291F]">
              {SIGNATURE_SECTION_COPY.heading}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#655647] sm:text-base">
            {SIGNATURE_SECTION_COPY.supportingCopy}
          </p>
        </div>
      </div>

      {/* Desktop & Laptop (>= 1024px): Single continuous 5-card draped rope gallery */}
      <div className="relative z-10 mx-auto mt-10 hidden max-w-[1320px] px-4 lg:mt-12 lg:block lg:px-8">
        <HangingRopeTier
          slots={desktopSlots}
          sagY={170}
          ropeCssHeight={148}
          stageMinHeightClass="h-[435px] xl:h-[455px] 2xl:h-[470px]"
          flippedMap={flippedMap}
          onToggleFlip={toggleCard}
        />
      </div>

      {/* Tablet Portrait (640px..1023px): Two draped rope tiers (3 cards + 2 cards) */}
      <div className="relative z-10 mx-auto mt-10 hidden max-w-[760px] space-y-6 px-4 sm:block lg:hidden">
        <HangingRopeTier
          slots={tabletTopSlots}
          sagY={150}
          ropeCssHeight={132}
          stageMinHeightClass="h-[395px]"
          flippedMap={flippedMap}
          onToggleFlip={toggleCard}
        />
        <HangingRopeTier
          slots={tabletBottomSlots}
          sagY={140}
          ropeCssHeight={122}
          stageMinHeightClass="h-[390px]"
          flippedMap={flippedMap}
          onToggleFlip={toggleCard}
        />
      </div>

      {/* Mobile (< 640px): Three crisp coir rope tiers (2 + 2 + 1) */}
      <div className="relative z-10 mx-auto mt-8 block max-w-[430px] space-y-4 px-3 sm:hidden">
        <HangingRopeTier
          slots={mobileRow1}
          sagY={135}
          ropeCssHeight={108}
          stageMinHeightClass="h-[345px]"
          flippedMap={flippedMap}
          onToggleFlip={toggleCard}
        />
        <HangingRopeTier
          slots={mobileRow2}
          sagY={135}
          ropeCssHeight={108}
          stageMinHeightClass="h-[345px]"
          flippedMap={flippedMap}
          onToggleFlip={toggleCard}
        />
        <HangingRopeTier
          slots={mobileRow3}
          sagY={120}
          ropeCssHeight={96}
          stageMinHeightClass="h-[340px]"
          flippedMap={flippedMap}
          onToggleFlip={toggleCard}
        />
      </div>

      {/* Subtle bottom cue & optional reset when user turned cards around */}
      <div className="relative z-10 mx-auto mt-4 flex max-w-[1280px] flex-col items-center justify-between gap-3 border-t border-[#D8C5A8]/80 px-4 pt-5 text-center sm:flex-row sm:px-8 sm:text-left lg:px-12">
        <div className="flex flex-col gap-0.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#873F2D]">
            {SIGNATURE_SECTION_COPY.interactionHint}
          </p>
          <p className="text-xs text-[#655647]">
            {SIGNATURE_SECTION_COPY.priceDisclaimer}
          </p>
        </div>

        {anyFlipped && (
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#D8C5A8] bg-[#FAF6EE] px-4 py-2 text-xs font-medium text-[#33291F] shadow-sm transition-colors hover:border-[#873F2D] hover:text-[#873F2D]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#873F2D]" aria-hidden="true" />
            <span>Turn All to Photos</span>
          </button>
        )}
      </div>
    </section>
  );
}
