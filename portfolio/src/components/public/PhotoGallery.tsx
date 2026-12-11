'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { MediaFrame } from './MediaFrame';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type Photo = { url: string; caption?: string };

/** Responsive photo grid; each photo opens in a keyboard-navigable lightbox. */
export function PhotoGallery({ photos, className, aspect = 'aspect-[4/3]' }: { photos: Photo[]; className?: string; aspect?: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  const open = (i: number) => { setIndex(i); dialogRef.current?.showModal(); };
  const step = useCallback((delta: number) => setIndex(i => (i === null ? i : (i + delta + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, step]);

  if (!photos.length) return null;
  // Show only as many tiles as fill complete rows; the rest open from a "+N" tile.
  // Mobile: a full-width cover plus pairs. Desktop: a 2×2 cover plus rows of three.
  const n = photos.length;
  const mobileCount = n <= 2 ? n : n % 2 === 1 ? n : n - 1;
  const desktopCount = n <= 2 ? n : n - (n % 3);
  const current = index !== null ? photos[index] : null;

  return (
    <>
      <ul className={cn('grid grid-cols-2 gap-2 sm:gap-3', photos.length > 2 && 'sm:grid-cols-3', className)}>
        {photos.map((photo, i) => {
          const featured = i === 0 && photos.length > 2;
          const onMobile = i < mobileCount;
          const onDesktop = i < desktopCount;
          if (!onMobile && !onDesktop) return null;
          const moreMobile = i === mobileCount - 1 && photos.length > mobileCount ? photos.length - mobileCount : 0;
          const moreDesktop = i === desktopCount - 1 && photos.length > desktopCount ? photos.length - desktopCount : 0;
          return (
            <li key={photo.url} className={cn(featured && 'col-span-2 sm:row-span-2', n === 1 && 'col-span-2', !onMobile && 'hidden sm:block', !onDesktop && 'sm:hidden')}>
              <button
                type="button"
                onClick={() => open(i)}
                className={cn('group relative block w-full overflow-hidden rounded-lg border border-border bg-muted', featured ? cn(aspect, 'sm:aspect-auto sm:h-full') : aspect)}
                aria-label={`View photo: ${photo.caption || `photo ${i + 1}`}`}
              >
                <MediaFrame
                  src={photo.url}
                  alt={photo.caption || ''}
                  sizes={featured ? '(max-width: 640px) 100vw, 66vw' : '(max-width: 640px) 50vw, 33vw'}
                  className="absolute inset-0"
                />
                {[moreMobile && 'flex sm:hidden', moreDesktop && 'hidden sm:flex'].map((visibility, k) => visibility && (
                  <span key={k} className={cn('absolute inset-0 items-center justify-center bg-black/55 text-2xl font-semibold text-white', visibility)}>
                    +{k === 0 ? moreMobile : moreDesktop}
                  </span>
                ))}
              </button>
            </li>
          );
        })}
      </ul>
      <dialog
        ref={dialogRef}
        onClose={() => setIndex(null)}
        onClick={event => event.target === dialogRef.current && dialogRef.current?.close()}
        className="m-auto w-[min(1100px,94vw)] max-w-none overflow-visible bg-transparent p-0 outline-none focus-visible:outline-none backdrop:bg-background/90 backdrop:backdrop-blur-sm"
      >
        {current && (
          <figure className="relative">
            <div className="relative h-[min(78vh,760px)] w-full">
              <Image src={current.url} alt={current.caption || ''} fill sizes="94vw" className="object-contain" />
            </div>
            <figcaption className="mt-3 flex items-center justify-between gap-4 text-sm text-muted-foreground">
              <span>{current.caption}</span>
              <span className="shrink-0 text-xs tabular-nums">{(index ?? 0) + 1} / {photos.length}</span>
            </figcaption>
            <Button size="icon" variant="secondary" aria-label="Close" className="absolute right-2 top-2 rounded-full" onClick={() => dialogRef.current?.close()}><X /></Button>
            {photos.length > 1 && (
              <>
                <Button size="icon" variant="secondary" aria-label="Previous photo" className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full" onClick={() => step(-1)}><ChevronLeft /></Button>
                <Button size="icon" variant="secondary" aria-label="Next photo" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full" onClick={() => step(1)}><ChevronRight /></Button>
              </>
            )}
          </figure>
        )}
      </dialog>
    </>
  );
}
