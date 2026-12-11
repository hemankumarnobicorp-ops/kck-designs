import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { DishItem } from '../data/menu';
import { PlateImage } from './PlateImage';

interface MainPlateProps {
  dish: DishItem;
  direction: number;
}

/**
 * Large circular floating centerpiece plate anchored to a giant circular
 * turntable extending off the left of the stage (`calc(50% - var(--orbit-r)) 50%`).
 * Because x = r * cos(theta) <= r for every angle, entering and exiting plates
 * curve strictly along the left top-to-bottom perimeter and NEVER overlap
 * the center editorial typography or mobile side selector.
 */
export function MainPlate({ dish, direction }: MainPlateProps) {
  const reducedMotion = useReducedMotion();

  const orbitalEase = [0.42, 0, 0.35, 1] as const;

  const turntableVariants = {
    enter: (dir: number) =>
      reducedMotion
        ? { opacity: 0, scale: 0.96 }
        : {
            rotate: dir >= 0 ? -48 : 48,
            scale: 0.94,
            opacity: 0,
          },
    center: {
      rotate: 0,
      scale: 1,
      opacity: 1,
      transition: {
        rotate: { duration: reducedMotion ? 0 : 1.7, ease: orbitalEase },
        scale: { duration: reducedMotion ? 0 : 1.7, ease: orbitalEase },
        opacity: { duration: reducedMotion ? 0.2 : 0.48, ease: 'easeOut' as const },
      },
    },
    exit: (dir: number) =>
      reducedMotion
        ? { opacity: 0, scale: 0.96, transition: { duration: 0.2 } }
        : {
            rotate: dir >= 0 ? 48 : -48,
            scale: 0.94,
            opacity: 0,
            transition: {
              rotate: { duration: 1.7, ease: orbitalEase },
              scale: { duration: 1.7, ease: orbitalEase },
              opacity: { delay: 0.78, duration: 0.82, ease: 'easeInOut' as const },
            },
          },
  };

  return (
    <div className="relative flex items-center justify-center [--orbit-r:320px] sm:[--orbit-r:380px] md:[--orbit-r:430px] xl:[--orbit-r:540px] 2xl:[--orbit-r:600px]">
      {/* Grounded warm ambient halo directly under resting dish slot */}
      <div
        className="pointer-events-none absolute inset-4 rounded-full bg-[#D8C5A8]/35 blur-2xl"
        aria-hidden="true"
      />

      <div className="relative aspect-square w-[224px] sm:w-[270px] md:w-[310px] lg:w-[320px] xl:w-[clamp(355px,29vw,440px)]">
        {/* Stationary recessed antique-gold circular coaster ring on the table surface */}
        <div
          className="pointer-events-none absolute -inset-3 rounded-full border border-[#B18A55]/25"
          aria-hidden="true"
        />

        <AnimatePresence mode="popLayout" custom={direction} initial={false}>
          <motion.div
            key={dish.id}
            custom={direction}
            variants={turntableVariants}
            initial="enter"
            animate="center"
            exit="exit"
            style={{
              transformOrigin: 'calc(50% - var(--orbit-r)) 50%',
            }}
            className="absolute inset-0 h-full w-full will-change-transform"
          >
            <motion.div
              animate={reducedMotion ? undefined : { y: [-3.5, 3.5, -3.5] }}
              transition={
                reducedMotion
                  ? undefined
                  : { duration: 6, repeat: Infinity, ease: 'easeInOut' }
              }
              className="plate-stage-shadow h-full w-full rounded-full"
            >
              <PlateImage
                src={dish.image}
                alt={dish.imageAlt}
                crop={dish.plateCrop}
                className="h-full w-full ring-1 ring-[#D8C5A8]/60"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
