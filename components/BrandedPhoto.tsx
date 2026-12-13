import Image from 'next/image';

/**
 * Real free-licensed photo with the KisanStatus logo pill overlaid in the UI.
 * Binary images cannot be pushed through the snapshot procedure, so the photo
 * stays on the licence source's stable CDN (Pexels) and the logo is layered
 * on top at render time. Licence + photographer must be recorded in
 * IMAGE_PIPELINE.md and shown in the caption credit.
 */
export default function BrandedPhoto({
  src,
  alt,
  caption,
  credit,
  priority = false,
  logoSide = 'right',
  objectPosition = 'center',
}: {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  priority?: boolean;
  logoSide?: 'left' | 'right';
  objectPosition?: string;
}) {
  return (
    <figure className="my-6 rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-md">
      <div className="relative">
        <Image
          src={src}
          alt={alt}
          width={1200}
          height={675}
          className="w-full object-cover"
          style={{ maxHeight: '420px', objectPosition }}
          sizes="(max-width: 768px) 92vw, 768px"
          quality={72}
          priority={priority}
          loading={priority ? undefined : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
        />
        <span
          aria-hidden="true"
          className={`absolute bottom-3 ${logoSide === 'left' ? 'left-3' : 'right-3'} flex items-center gap-1.5 rounded-full bg-white/85 py-1 pl-1 pr-3 shadow`}
        >
          <Image src="/logo.png" alt="" width={22} height={22} className="rounded-full" />
          <span className="text-[11px] font-bold text-green-900">KisanStatus.com</span>
        </span>
      </div>
      <figcaption className="text-center text-xs text-[var(--color-text-muted)] py-2 bg-[var(--color-bg-alt)] border-t border-[var(--color-border)]">
        {caption} <span className="opacity-75">Photo: {credit}</span>
      </figcaption>
    </figure>
  );
}
