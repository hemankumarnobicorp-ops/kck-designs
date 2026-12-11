import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Sparkles, Star } from 'lucide-react';
import { useState } from 'react';
import { SHOWCASE_BRAND, type DishItem } from '../data/menu';

interface ChefPanelProps {
  dish: DishItem;
}

type PanelTab = 'overview' | 'notes';

/**
 * Right vertical Chef's Selection panel with illustrative design placeholder
 * rating badge, editorial tasting note, pairing hint, and proposed price.
 */
export function ChefPanel({ dish }: ChefPanelProps) {
  const [tab, setTab] = useState<PanelTab>('overview');
  const reducedMotion = useReducedMotion();

  return (
    <aside
      aria-label="Chef selection panel"
      className="relative z-10 w-full rounded-[28px] border border-[#D8C5A8]/80 bg-[#FAF6EE]/90 p-5 shadow-[0_22px_54px_-18px_rgba(51,41,31,0.14)] backdrop-blur-sm sm:p-6 md:max-w-3xl xl:w-[330px] xl:max-w-none xl:shrink-0"
    >
      {/* Top heading + restrained view switcher echoing video card tabs */}
      <div className="flex items-center justify-between gap-2 border-b border-[#D8C5A8]/65 pb-3">
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#873F2D]">
          {SHOWCASE_BRAND.panelHeading}
        </span>

        <div className="inline-flex rounded-full bg-[#F2EDE3] p-0.5 text-[11px] font-medium">
          <button
            type="button"
            onClick={() => setTab('overview')}
            className={`rounded-full px-2.5 py-1 transition-colors ${
              tab === 'overview'
                ? 'bg-[#33291F] text-[#F2EDE3]'
                : 'text-[#655647] hover:text-[#33291F]'
            }`}
          >
            Overview
          </button>
          <button
            type="button"
            onClick={() => setTab('notes')}
            className={`rounded-full px-2.5 py-1 transition-colors ${
              tab === 'notes'
                ? 'bg-[#33291F] text-[#F2EDE3]'
                : 'text-[#655647] hover:text-[#33291F]'
            }`}
          >
            Notes
          </button>
        </div>
      </div>

      {/* Rounded rating indicator clearly marked as design placeholder */}
      <div className="mt-4 flex items-center gap-3.5">
        <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl border border-[#B18A55]/45 bg-[#F2EDE3]">
          <span className="font-serif text-2xl font-bold leading-none text-[#33291F]">
            {dish.illustrativeRating}
          </span>
          <Star
            className="mt-1 h-3.5 w-3.5 fill-[#B18A55] text-[#B18A55]"
            aria-hidden="true"
          />
        </div>

        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#526044]">
            Dish #{dish.number}
          </p>
          <p className="mt-0.5 text-[11px] leading-snug text-[#655647]">
            {dish.ratingCaption}
          </p>
        </div>
      </div>

      {/* Transitioning editorial dish details */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={`${dish.id}-${tab}`}
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: reducedMotion ? 0.12 : 0.34, ease: [0.42, 0, 0.35, 1] }}
          className="mt-4 min-h-[146px]"
        >
          <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#B18A55]">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            <span>{dish.chefLabel}</span>
          </p>

          <h2 className="mt-1.5 font-serif text-2xl font-semibold leading-tight text-[#33291F]">
            {dish.name}
          </h2>

          {tab === 'overview' ? (
            <p className="mt-2.5 text-sm leading-relaxed text-[#655647]">{dish.chefNote}</p>
          ) : (
            <div className="mt-2.5 space-y-2">
              <ul className="space-y-1.5 text-xs text-[#655647]">
                {dish.tastingNotes.map((note) => (
                  <li key={note} className="flex items-center gap-2">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#526044]"
                      aria-hidden="true"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
              <p className="pt-1 text-xs text-[#655647]">
                <span className="font-semibold text-[#33291F]">Best alongside:</span>{' '}
                {dish.pairings}
              </p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Proposed price footer */}
      <div className="mt-4 flex items-center justify-between border-t border-[#D8C5A8]/65 pt-3.5">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#655647]">
            {dish.priceLabel}
          </p>
          <p className="text-[10px] text-[#655647]/80">{SHOWCASE_BRAND.placeholderNotice}</p>
        </div>
        <span className="font-serif text-2xl font-bold text-[#873F2D]">{dish.price}</span>
      </div>
    </aside>
  );
}
