import { useEffect, useState } from 'react';

/**
 * Tracks which section id is currently active based on scroll position:
 * - Returns null near the very top of the page (inside the Hero).
 * - Highlights the last section when scrolled to the bottom of the document.
 * - Otherwise highlights the last section whose top has crossed the upper 35% reading line.
 */
export function useActiveSection(ids: readonly string[], enabled = true): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);
  const key = ids.join(',');

  useEffect(() => {
    if (!enabled || !key || typeof window === 'undefined') {
      setActiveId(null);
      return;
    }

    const sectionIds = key.split(',');
    let frame = 0;
    let scheduled = false;

    const compute = () => {
      const elements = sectionIds
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);
      if (elements.length === 0) {
        setActiveId(null);
        return;
      }

      if (window.scrollY < 120) {
        setActiveId(null);
        return;
      }

      const docHeight = document.documentElement.scrollHeight;
      if (docHeight > window.innerHeight && window.innerHeight + window.scrollY >= docHeight - 48) {
        const last = elements[elements.length - 1];
        setActiveId(last ? last.id : null);
        return;
      }

      const triggerLine = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= triggerLine) {
          current = el.id;
        } else {
          break;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (scheduled) return;
      scheduled = true;
      frame = window.requestAnimationFrame(() => {
        scheduled = false;
        compute();
      });
    };

    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (scheduled) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [key, enabled]);

  return enabled ? activeId : null;
}
