import { useEffect, useState } from 'react';

/** Tracks which section id is currently in the upper reading zone of the viewport. */
export function useActiveSection(ids: readonly string[], enabled = true): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);
  const key = ids.join(',');

  useEffect(() => {
    if (!enabled || !key || typeof IntersectionObserver === 'undefined') {
      setActiveId(null);
      return;
    }
    const elements = key
      .split(',')
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const current = elements.find((el) => visible.has(el.id));
        if (current) setActiveId(current.id);
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0 },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [key, enabled]);

  return enabled ? activeId : null;
}
