'use client';

import { useEffect, type RefObject } from 'react';

const DEFAULT_MOBILE_QUERY = '(max-width: 1100px), (pointer: coarse)';
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

export interface UseCardStackOptions {
  maxQuery?: string;
  equalHeight?: boolean;
  peekPx?: number;
  onActiveChange?: (index: number) => void;
  deps?: readonly unknown[];
}

function getHeaderOffset(): number {
  const headerEl =
    document.querySelector<HTMLElement>('.edition-header') ??
    document.querySelector<HTMLElement>('header');
  return headerEl ? Math.max(headerEl.offsetHeight + 8, 66) : 66;
}

/**
 * Sticky card-stack cascade for mobile and tablet viewports:
 * each card pins at `--stack-top` (`peekPx` below the previous card) while
 * cards underneath gently scale back and dim as the next card rises over them.
 * Tall cards wait until their bottom reaches the viewport before sticking.
 */
export function useCardStack(
  gridRef: RefObject<HTMLElement | null>,
  cardSelector: string,
  belowSelectors: string[] = [],
  {
    maxQuery = DEFAULT_MOBILE_QUERY,
    equalHeight = false,
    peekPx = 12,
    onActiveChange,
    deps = []
  }: UseCardStackOptions = {}
): void {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const small = window.matchMedia(maxQuery);
    const reduced = window.matchMedia(REDUCED_MOTION_QUERY);
    let stopMotion: (() => void) | null = null;
    let resizeTimer = 0;
    let lastWidth = -1;
    let lastActiveIdx = -1;

    const clear = () => {
      if (stopMotion) {
        stopMotion();
        stopMotion = null;
      }
      gridRef.current?.querySelectorAll<HTMLElement>(cardSelector).forEach((card) => {
        card.style.removeProperty('--stack-top');
        card.style.removeProperty('--dim');
        card.style.zIndex = '';
        card.style.minHeight = '';
        card.style.scale = '';
      });
    };

    const startMotion = (grid: HTMLElement, cards: HTMLElement[], tops: number[]) => {
      let frame = 0;
      let near = false;
      const lastScale: string[] = [];
      const lastDim: string[] = [];

      const update = () => {
        frame = 0;
        const vh = window.innerHeight || 1;
        const rectsTop = cards.map((card) => card.getBoundingClientRect().top);

        let topVisibleIdx = 0;
        cards.forEach((card, i) => {
          const nextTop = rectsTop[i + 1];
          if (nextTop !== undefined) {
            const q = Math.min(1, Math.max(0, (vh - nextTop) / vh));
            const depth = Math.min(cards.length - 1 - i, 3);
            const nextScale = q > 0 ? (1 - 0.032 * depth * q).toFixed(4) : '';
            if (nextScale !== lastScale[i]) {
              lastScale[i] = nextScale;
              card.style.scale = nextScale;
            }
            const nextDim = q > 0 ? (0.08 * Math.min(depth, 2) * q).toFixed(3) : '0';
            if (nextDim !== lastDim[i]) {
              lastDim[i] = nextDim;
              card.style.setProperty('--dim', nextDim);
            }
          }

          if (i > 0 && rectsTop[i] <= tops[i] + 64) {
            topVisibleIdx = i;
          }
        });

        if (onActiveChange && topVisibleIdx !== lastActiveIdx) {
          lastActiveIdx = topVisibleIdx;
          onActiveChange(topVisibleIdx);
        }
      };

      const onScroll = () => {
        if (near && !frame) {
          frame = requestAnimationFrame(update);
        }
      };

      const io = new IntersectionObserver(
        ([entry]) => {
          near = entry.isIntersecting;
          if (near) onScroll();
        },
        { rootMargin: '100% 0px 100% 0px' }
      );
      io.observe(grid);
      update();
      window.addEventListener('scroll', onScroll, { passive: true });

      return () => {
        io.disconnect();
        window.removeEventListener('scroll', onScroll);
        cancelAnimationFrame(frame);
      };
    };

    const setup = () => {
      clear();
      const grid = gridRef.current;
      if (!grid || !small.matches || reduced.matches) return;

      lastWidth = window.innerWidth;
      const head = getHeaderOffset();
      const extra = belowSelectors.reduce(
        (sum, sel) => sum + (document.querySelector<HTMLElement>(sel)?.offsetHeight || 0),
        0
      );
      const cards = Array.from(grid.querySelectorAll<HTMLElement>(cardSelector));
      if (cards.length < 2) return;

      if (equalHeight) {
        cards.forEach((card) => {
          card.style.minHeight = '';
        });
        const maxH = Math.max(...cards.map((card) => card.offsetHeight));
        cards.forEach((card) => {
          card.style.minHeight = `${maxH}px`;
        });
      }

      const tops = cards.map((card, i) => {
        card.style.zIndex = String(i + 1);
        const ideal = head + extra + 8 + i * peekPx;
        const fit = Math.max(head + 8, window.innerHeight - card.offsetHeight - 14);
        const top = Math.round(Math.min(ideal, fit));
        card.style.setProperty('--stack-top', `${top}px`);
        return top;
      });

      stopMotion = startMotion(grid, cards, tops);
    };

    const onResize = () => {
      if (window.innerWidth === lastWidth) return;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(setup, 150);
    };

    const rafSetup = requestAnimationFrame(setup);
    small.addEventListener('change', setup);
    reduced.addEventListener('change', setup);
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafSetup);
      window.clearTimeout(resizeTimer);
      small.removeEventListener('change', setup);
      reduced.removeEventListener('change', setup);
      window.removeEventListener('resize', onResize);
      clear();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gridRef, ...deps]);
}

/**
 * Synchronizes a sticky section header (`stickyRef`) with the stacked deck below it
 * so the header glides upward cleanly alongside the stack when leaving the viewport.
 */
export function useStickyHeaderPush(
  stickyRef: RefObject<HTMLElement | null>,
  gridRef: RefObject<HTMLElement | null>,
  cardSelector: string,
  {
    maxQuery = DEFAULT_MOBILE_QUERY,
    deps = []
  }: { maxQuery?: string; deps?: readonly unknown[] } = {}
): void {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const topEl = stickyRef.current;
    const grid = gridRef.current;
    const reduced = window.matchMedia(REDUCED_MOTION_QUERY);
    if (!topEl || !grid || reduced.matches) return;

    const stackMm = window.matchMedia(maxQuery);
    let near = false;
    let frame = 0;
    let lastOffset = 0;

    const sync = () => {
      frame = 0;
      const firstCard = grid.querySelector<HTMLElement>(cardSelector);
      if (!stackMm.matches || reduced.matches || !firstCard) {
        if (topEl.style.transform) {
          topEl.style.transform = '';
          lastOffset = 0;
        }
        return;
      }

      const stackTop = parseFloat(firstCard.style.getPropertyValue('--stack-top'));
      if (!stackTop) {
        if (topEl.style.transform) {
          topEl.style.transform = '';
          lastOffset = 0;
        }
        return;
      }

      const cardTop = firstCard.getBoundingClientRect().top;
      const offset = cardTop < stackTop ? cardTop - stackTop : 0;
      const snapped = offset < -0.5 ? Math.round(offset * 2) / 2 : 0;
      if (snapped !== lastOffset) {
        lastOffset = snapped;
        topEl.style.transform = snapped < 0 ? `translate3d(0, ${snapped.toFixed(1)}px, 0)` : '';
      }
    };

    const onScroll = () => {
      if (near && !frame) {
        frame = requestAnimationFrame(sync);
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        if (near) sync();
        else if (topEl.style.transform) {
          topEl.style.transform = '';
          lastOffset = 0;
        }
      },
      { rootMargin: '50% 0px 50% 0px' }
    );
    io.observe(grid);
    stackMm.addEventListener('change', sync);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', sync);

    return () => {
      io.disconnect();
      stackMm.removeEventListener('change', sync);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', sync);
      cancelAnimationFrame(frame);
      topEl.style.transform = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stickyRef, gridRef, ...deps]);
}
