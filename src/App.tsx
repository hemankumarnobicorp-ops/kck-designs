import { MotionConfig } from 'framer-motion';
import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react';
import { BackgroundShapes } from './components/BackgroundShapes';
import { ChefPanel } from './components/ChefPanel';
import { DishEditorial } from './components/DishEditorial';
import { DishSelector } from './components/DishSelector';
import { Header } from './components/Header';
import { MainPlate } from './components/MainPlate';
import { SignatureDishes3D } from './components/SignatureDishes3D';
import { DISHES } from './data/menu';
import { useMediaQuery } from './hooks/useMediaQuery';

const AUTO_CYCLE_MS = 3000;

export function App() {
  const [state, setState] = useState({ index: 0, direction: 1, turnCount: 0 });
  const [autoPlay, setAutoPlay] = useState(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const isWideDesktop = useMediaQuery('(min-width: 1280px)');

  const total = DISHES.length;
  const activeDish = DISHES[state.index];

  const selectIndex = useCallback(
    (nextIdx: number, explicitDirection?: number) => {
      setState((prev) => {
        const normalized = ((nextIdx % total) + total) % total;
        if (normalized === prev.index) return prev;
        const dir = explicitDirection ?? (normalized > prev.index ? 1 : -1);
        return {
          index: normalized,
          direction: dir,
          turnCount: prev.turnCount + dir,
        };
      });
    },
    [total],
  );

  const handlePrev = useCallback(() => {
    setState((prev) => ({
      index: (prev.index - 1 + total) % total,
      direction: -1,
      turnCount: prev.turnCount - 1,
    }));
  }, [total]);

  const handleNext = useCallback(() => {
    setState((prev) => ({
      index: (prev.index + 1) % total,
      direction: 1,
      turnCount: prev.turnCount + 1,
    }));
  }, [total]);

  // Keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrev();
      } else if (event.key === 'Home') {
        event.preventDefault();
        selectIndex(0, -1);
      } else if (event.key === 'End') {
        event.preventDefault();
        selectIndex(total - 1, 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, selectIndex, total]);

  // Reliable 3-second Play/Pause auto-cycle (runs unconditionally when Playing)
  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setTimeout(() => {
      handleNext();
    }, AUTO_CYCLE_MS);
    return () => window.clearTimeout(timer);
  }, [autoPlay, state.index, handleNext]);

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = event.changedTouches[0];
    if (!start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#F2EDE3] text-[#33291F]">
        {/* Existing Interactive Digital Menu Showcase (preserved intact) */}
        <section
          aria-label="Featured dishes interactive menu showcase"
          className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#F2EDE3]"
        >
          <BackgroundShapes dish={activeDish} turnCount={state.turnCount} />

        <Header
          activeIndex={state.index}
          total={total}
          autoPlay={autoPlay}
          onToggleAutoPlay={() => setAutoPlay((prev) => !prev)}
        />

        {/* Desktop (xl+): Left Plate · Center Title · Right ChefPanel + Bottom DishSelector.
            Mobile & Tablet (< xl): DishSelector sits right at the side of MainPlate! */}
        <main
          className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 items-center px-4 py-4 sm:px-8 xl:px-12 xl:py-2"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="grid w-full grid-cols-1 items-center gap-7 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[auto_minmax(0,1fr)_auto] xl:gap-10">
            {/* LEFT / TOP STAGE: Main circular plate + side dish selector on Mobile & Tablet */}
            <div className="flex items-center justify-center gap-3 sm:gap-6 lg:justify-start">
              <MainPlate dish={activeDish} direction={state.direction} />
              {!isWideDesktop && (
                <DishSelector
                  variant="side"
                  dishes={DISHES}
                  activeIndex={state.index}
                  onSelect={(idx) => selectIndex(idx)}
                  onPrev={handlePrev}
                  onNext={handleNext}
                />
              )}
            </div>

            {/* CENTER: Oversized editorial typography, eyebrow, description and price */}
            <div className="flex justify-center lg:justify-start">
              <DishEditorial dish={activeDish} direction={state.direction} />
            </div>

            {/* RIGHT (xl+) / SECOND ROW (mobile & tablet): Chef's Selection panel */}
            <div className="flex justify-center lg:col-span-2 xl:col-span-1 xl:justify-end">
              <ChefPanel dish={activeDish} />
            </div>
          </div>
        </main>

        {/* Bottom circular thumbnail strip strictly for Laptop & Monitor (>= 1280px) */}
        {isWideDesktop && (
          <DishSelector
            variant="bottom"
            dishes={DISHES}
            activeIndex={state.index}
            onSelect={(idx) => selectIndex(idx)}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        )}

        <span className="sr-only" aria-live="polite">
          Showing {activeDish.number} {activeDish.name}, {activeDish.price}
        </span>
        </section>

        {/* Below-Menu Section: Five Signature Dishes Cinematic Circular 3D Exhibition */}
        <SignatureDishes3D />
      </div>
    </MotionConfig>
  );
}

export default App;
