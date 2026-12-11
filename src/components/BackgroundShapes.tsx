import { motion, useReducedMotion } from 'framer-motion';
import type { DishItem } from '../data/menu';

interface BackgroundShapesProps {
  dish: DishItem;
  turnCount: number;
}

/**
 * Low-opacity organic sandstone, muted terracotta and Kerala-green shapes
 * combined with a large sweeping circular turntable ring track anchored to the
 * same curved arc along which the dishes orbit.
 */
export function BackgroundShapes({ dish, turnCount }: BackgroundShapesProps) {
  const reducedMotion = useReducedMotion();
  const { backdrop } = dish;
  const duration = reducedMotion ? 0 : 1.7;
  const backdropEase = [0.42, 0, 0.35, 1] as const;
  const arcRotation = turnCount * 24 + backdrop.ribbonRotate;

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Soft top-left & contextual ambient wash orbs */}
      <motion.div
        className="absolute -top-32 -left-24 h-[460px] w-[460px] rounded-full blur-3xl"
        animate={{
          backgroundColor: backdrop.secondaryBlobColor,
          opacity: backdrop.secondaryBlobOpacity * 0.52,
          x: backdrop.ribbonShiftX * 0.6,
          y: backdrop.ribbonShiftY * 0.5,
        }}
        transition={{ duration, ease: backdropEase }}
      />

      <motion.div
        className="absolute h-[420px] w-[420px] rounded-full blur-3xl"
        animate={{
          left: `${backdrop.orbX}%`,
          top: `${backdrop.orbY}%`,
          x: '-50%',
          y: '-50%',
          backgroundColor: backdrop.tertiaryColor,
          opacity: 0.12,
        }}
        transition={{ duration: duration * 1.05, ease: backdropEase }}
      />

      {/* Circular turntable ring & flowing diagonal organic ribbon tracking the plate orbit */}
      <motion.svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute -inset-[12%] h-[124%] w-[124%] overflow-visible"
        animate={{
          rotate: backdrop.ribbonRotate,
          x: backdrop.ribbonShiftX,
          y: backdrop.ribbonShiftY,
        }}
        transition={{ duration, ease: backdropEase }}
      >
        {/* Concentric sweeping turntable ring aligned with the left-anchored plate orbit */}
        <motion.circle
          cx="-280"
          cy="450"
          r="620"
          fill="none"
          strokeWidth="150"
          animate={{
            stroke: backdrop.ribbonColor,
            strokeOpacity: backdrop.ribbonOpacity,
            rotate: arcRotation,
          }}
          style={{ transformOrigin: '-280px 450px' }}
          transition={{ duration, ease: backdropEase }}
        />

        {/* Secondary warm sandstone diagonal wave passing gracefully behind hero & panel */}
        <motion.path
          d="M -420 1080 C 300 720, 620 290, 1140 130 C 1420 45, 1780 90, 2260 220"
          fill="none"
          strokeWidth="88"
          strokeLinecap="round"
          animate={{
            stroke: backdrop.secondaryBlobColor,
            strokeOpacity: Math.min(0.4, backdrop.secondaryBlobOpacity * 0.7),
          }}
          transition={{ duration: duration * 1.05, ease: backdropEase }}
        />

        {/* Fine antique-gold hairline trace along the turntable circumference */}
        <motion.circle
          cx="-280"
          cy="450"
          r="620"
          fill="none"
          stroke="#B18A55"
          strokeWidth="1.25"
          strokeDasharray="8 14"
          animate={{
            strokeOpacity: 0.22,
            rotate: turnCount * 22,
          }}
          style={{ transformOrigin: '-280px 450px' }}
          transition={{ duration: duration * 1.1, ease: backdropEase }}
        />
      </motion.svg>
    </div>
  );
}
