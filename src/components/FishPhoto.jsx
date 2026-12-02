export default function FishPhoto({
  image,
  name,
  className = 'h-full w-full object-cover',
  priority = false,
}) {
  if (!image) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#051a17] text-xs text-emerald-200/70">
        {name}
      </div>
    );
  }

  return (
    <picture className="block h-full w-full">
      {image.avif && <source srcSet={image.avif} type="image/avif" />}
      <img
        src={image.fallback}
        alt={image.alt || name}
        width={image.width}
        height={image.height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
