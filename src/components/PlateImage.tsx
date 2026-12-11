import type { PlateCrop } from '../data/menu';

interface PlateImageProps {
  src: string;
  alt: string;
  crop: PlateCrop;
  className?: string;
  loading?: 'eager' | 'lazy';
}

/**
 * Clips the square black-backdrop studio dish photograph strictly inside
 * its measured ceramic rim so the circular bowl floats cleanly onto the
 * Warm Ivory stage without any dark corners or borders.
 */
export function PlateImage({
  src,
  alt,
  crop,
  className = '',
  loading = 'eager',
}: PlateImageProps) {
  const tx = ((0.5 - crop.cx) * 100 * crop.scale).toFixed(2);
  const ty = ((0.5 - crop.cy) * 100 * crop.scale).toFixed(2);

  return (
    <div
      className={`relative aspect-square overflow-hidden rounded-full bg-[#E6DDD0] ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        draggable={false}
        className="block h-full w-full select-none object-cover pointer-events-none"
        style={{
          transformOrigin: '50% 50%',
          transform: `translate(${tx}%, ${ty}%) scale(${crop.scale})`,
        }}
      />
    </div>
  );
}
