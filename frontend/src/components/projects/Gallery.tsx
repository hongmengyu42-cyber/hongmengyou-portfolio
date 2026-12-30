import { useEffect, useRef, useState } from 'react';
import type { ProjectImage as ProjectImageData } from '../../api/types';
import { Icon } from '../ui/Icon';

/** Screenshots at their natural proportions, with a modal lightbox for full-size inspection. */
export function Gallery({ images }: { images: ProjectImageData[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (activeIndex === null && dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null || images.length <= 1) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') setActiveIndex((i) => (i === null ? 0 : (i + 1) % images.length));
      if (event.key === 'ArrowLeft') setActiveIndex((i) => (i === null ? 0 : (i - 1 + images.length) % images.length));
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [activeIndex, images.length]);

  if (images.length === 0) return null;
  const [first, ...rest] = images;
  if (!first) return null;

  const activeImage = activeIndex !== null ? images[activeIndex] : undefined;

  return (
    <div className="space-y-6">
      <figure className="group relative overflow-hidden rounded-card border border-line bg-surface-2 shadow-soft">
        <img
          src={first.url}
          alt={first.altText}
          width={first.width}
          height={first.height}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.01] dark:brightness-[0.94] dark:contrast-[1.02]"
        />
        <button
          type="button"
          onClick={() => setActiveIndex(0)}
          aria-label={`Expand image 1 of ${images.length}`}
          className="absolute inset-0 cursor-zoom-in rounded-card focus-visible:-outline-offset-2"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/90 px-3 py-1.5 text-xs font-medium text-ink opacity-0 shadow-soft backdrop-blur transition-opacity group-hover:opacity-100"
          >
            <Icon name="zoom-in" size={14} /> Enlarge
          </span>
        </button>
      </figure>

      {rest.length > 0 ? (
        <ul className="grid gap-6 sm:grid-cols-2">
          {rest.map((image, restIndex) => {
            const index = restIndex + 1;
            return (
              <li key={image.id}>
                <figure className="group relative overflow-hidden rounded-card border border-line bg-surface-2 shadow-soft">
                  <img
                    src={image.url}
                    alt={image.altText}
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.01] dark:brightness-[0.94] dark:contrast-[1.02]"
                  />
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Expand image ${index + 1} of ${images.length}`}
                    className="absolute inset-0 cursor-zoom-in rounded-card focus-visible:-outline-offset-2"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/90 px-3 py-1.5 text-xs font-medium text-ink opacity-0 shadow-soft backdrop-blur transition-opacity group-hover:opacity-100"
                    >
                      <Icon name="zoom-in" size={14} /> Enlarge
                    </span>
                  </button>
                </figure>
              </li>
            );
          })}
        </ul>
      ) : null}

      <dialog
        ref={dialogRef}
        aria-label="Screenshot viewer"
        onClose={() => setActiveIndex(null)}
        onClick={(event) => event.target === dialogRef.current && setActiveIndex(null)}
        className="m-auto max-h-[92vh] w-[min(76rem,calc(100vw-2rem))] overflow-hidden rounded-card border border-line bg-surface p-0 text-ink shadow-lift backdrop:bg-black/75"
      >
        {activeImage && activeIndex !== null ? (
          <div className="flex max-h-[92vh] flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3 sm:px-6">
              <p className="truncate text-sm text-muted">
                <span className="mr-2 font-mono text-xs text-ink">
                  {activeIndex + 1} / {images.length}
                </span>
                {activeImage.altText}
              </p>
              <div className="flex shrink-0 items-center gap-1">
                {images.length > 1 ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setActiveIndex((activeIndex - 1 + images.length) % images.length)}
                      aria-label="Previous screenshot"
                      className="grid h-11 w-11 place-items-center rounded-control text-ink transition-colors hover:bg-surface-2"
                    >
                      <Icon name="chevron-left" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveIndex((activeIndex + 1) % images.length)}
                      aria-label="Next screenshot"
                      className="grid h-11 w-11 place-items-center rounded-control text-ink transition-colors hover:bg-surface-2"
                    >
                      <Icon name="chevron-right" />
                    </button>
                  </>
                ) : null}
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close viewer"
                  className="grid h-11 w-11 place-items-center rounded-control text-ink transition-colors hover:bg-surface-2"
                >
                  <Icon name="x" />
                </button>
              </div>
            </div>
            <div className="overflow-auto bg-surface-2 p-2 sm:p-4">
              <img
                src={activeImage.url}
                alt={activeImage.altText}
                width={activeImage.width}
                height={activeImage.height}
                className="mx-auto max-h-[78vh] w-auto rounded-control object-contain"
              />
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
