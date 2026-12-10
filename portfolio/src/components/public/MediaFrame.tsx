import Image from 'next/image';
import { cn } from '@/lib/utils';

/**
 * Shows an image whole (never cropped) on top of a soft, blurred fill of itself,
 * so artwork, logos, posters and photos of any shape sit cleanly in a fixed frame.
 */
export function MediaFrame({ src, alt = '', sizes, preload = false, className, imageClassName, zoom = true }: {
  src: string;
  alt?: string;
  sizes: string;
  preload?: boolean;
  className?: string;
  imageClassName?: string;
  zoom?: boolean;
}) {
  return (
    <div className={cn('relative isolate overflow-hidden bg-muted', className)}>
      <Image src={src} alt="" aria-hidden="true" fill sizes="64px" className="-z-10 scale-125 object-cover opacity-70 blur-2xl saturate-150" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-background/25" />
      <Image
        src={src}
        alt={alt}
        fill
        preload={preload}
        sizes={sizes}
        className={cn('object-contain transition-transform duration-500 ease-out', zoom && 'group-hover:scale-[1.03]', imageClassName)}
      />
    </div>
  );
}
