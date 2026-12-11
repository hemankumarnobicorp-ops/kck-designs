import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { DishItem } from '../data/menu';

interface DishEditorialProps {
  dish: DishItem;
  direction: number;
}

/**
 * Center editorial typography block displaying category eyebrow,
 * oversized serif + sans stacked dish name, description and proposed price.
 */
export function DishEditorial({ dish, direction }: DishEditorialProps) {
  const reducedMotion = useReducedMotion();
  const isLongTitle = dish.titleLine1.length > 13 || dish.titleLine2.length > 13;

  const editorialEase = [0.42, 0, 0.35, 1] as const;

  const slideVariants = {
    enter: (dir: number) =>
      reducedMotion
        ? { opacity: 0 }
        : { opacity: 0, y: dir >= 0 ? 34 : -34 },
    center: {
      opacity: 1,
      y: 0,
      transition: { duration: reducedMotion ? 0.15 : 1.0, ease: editorialEase },
    },
    exit: (dir: number) =>
      reducedMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            y: dir >= 0 ? -28 : 28,
            transition: { duration: 0.52, ease: [0.4, 0, 0.6, 1] as const },
          },
  };

  return (
    <div className="relative w-full min-w-0 max-w-xl text-center lg:text-left">
      <AnimatePresence mode="popLayout" custom={direction} initial={false}>
        <motion.div
          key={dish.id}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
        >
          {/* Small editorial eyebrow */}
          <div className="inline-flex items-center justify-center gap-2 lg:justify-start">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full bg-[#873F2D]"
              aria-hidden="true"
            />
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#526044]">
              {dish.eyebrow}
            </p>
          </div>

          {/* Oversized two-tier editorial dish name */}
          <h1
            className={`mt-3 text-[#33291F] ${
              isLongTitle
                ? 'text-[clamp(1.8rem,3.3vw,3.15rem)] leading-[0.98]'
                : 'text-[clamp(2.2rem,4.2vw,4rem)] leading-[0.94]'
            }`}
          >
            <span className="block font-serif font-medium uppercase tracking-[0.02em] text-[#33291F]/90">
              {dish.titleLine1}
            </span>{' '}
            <span className="mt-1 block font-sans font-extrabold uppercase tracking-[-0.025em] text-[#33291F]">
              {dish.titleLine2}
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#655647] sm:text-base lg:mx-0">
            {dish.description}
          </p>

          {/* Price and category detail strip */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2.5 border-t border-[#D8C5A8]/80 pt-4 lg:justify-start">
            <div className="flex items-baseline gap-2 whitespace-nowrap">
              <span className="font-serif text-3xl font-semibold tracking-tight text-[#33291F]">
                {dish.price}
              </span>
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#655647]">
                {dish.priceLabel}
              </span>
            </div>

            <span className="hidden h-4 w-px bg-[#B18A55]/45 2xl:inline-block" aria-hidden="true" />

            <span className="whitespace-nowrap rounded-full border border-[#B18A55]/50 bg-[#FAF6EE]/80 px-3 py-1 text-[11px] font-medium tracking-wider text-[#873F2D]">
              {dish.category}
            </span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
