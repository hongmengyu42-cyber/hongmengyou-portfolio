import type { ReactNode } from 'react';
import { useSectionOrder } from '../../content/ContentProvider';

interface SectionProps {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
  tinted?: boolean;
}

/** Shared page-section frame: consistent spacing, heading hierarchy (h2) and anchor target. */
export function Section({ id, eyebrow, title, description, children, tinted = false }: SectionProps) {
  const headingId = `${id}-heading`;
  const order = useSectionOrder(id);
  const displayEyebrow =
    order !== null ? eyebrow.replace(/^\d+\s*\/\s*/, `${String(order + 1).padStart(2, '0')} / `) : eyebrow;
  const isTinted = order !== null ? order % 2 === 1 : tinted;

  return (
    <section id={id} aria-labelledby={headingId} className={isTinted ? 'bg-surface-2' : ''}>
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <header className="mb-12 max-w-2xl">
          <p className="eyebrow mb-3">{displayEyebrow}</p>
          <h2 id={headingId} className="text-3xl font-semibold md:text-4xl">
            {title}
          </h2>
          {description ? <p className="mt-4 text-lg text-muted">{description}</p> : null}
        </header>
        {children}
      </div>
    </section>
  );
}
