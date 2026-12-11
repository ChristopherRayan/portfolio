'use client';

import { useEffect, useRef, useState } from 'react';
import { Link2, Linkedin, X } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

/** Renders sanitized article HTML; images open in an accessible lightbox. */
export function ArticleBody({ html }: { html: string }) {
  const contentRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [image, setImage] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (target instanceof HTMLImageElement) {
        setImage({ src: target.currentSrc || target.src, alt: target.alt });
        dialogRef.current?.showModal();
      }
    };
    content.addEventListener('click', onClick);
    return () => content.removeEventListener('click', onClick);
  }, []);

  return (
    <>
      <div
        ref={contentRef}
        className="rich-text-content prose prose-lg max-w-[75ch] dark:prose-invert prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-primary prose-a:underline-offset-4 prose-img:rounded-lg prose-pre:rounded-lg"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <dialog
        ref={dialogRef}
        onClose={() => setImage(null)}
        onClick={event => event.target === dialogRef.current && dialogRef.current?.close()}
        className="m-auto max-h-[92vh] max-w-[92vw] rounded-lg outline-none focus-visible:outline-none border border-border bg-card p-0 backdrop:bg-background/80 backdrop:backdrop-blur-sm"
      >
        {image && (
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element -- arbitrary article images */}
            <img src={image.src} alt={image.alt} className="max-h-[88vh] w-auto object-contain" />
            <Button size="icon" variant="secondary" aria-label="Close image" className="absolute right-3 top-3 rounded-full" onClick={() => dialogRef.current?.close()}>
              <X />
            </Button>
          </div>
        )}
      </dialog>
    </>
  );
}

export function ShareActions({ title }: { title: string }) {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied');
    } catch {
      toast.error('Couldn’t copy the link');
    }
  };
  const linkedIn = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank', 'noopener,noreferrer,width=600,height=500');
  };
  return (
    <div className="flex items-center gap-2" aria-label={`Share “${title}”`} role="group">
      <Button variant="outline" size="sm" onClick={copy}><Link2 aria-hidden="true" />Copy link</Button>
      <Button variant="outline" size="sm" onClick={linkedIn}><Linkedin aria-hidden="true" />Share</Button>
    </div>
  );
}
