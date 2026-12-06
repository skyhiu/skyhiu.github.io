interface ResponsiveImageProps {
  name: string;
  widths: readonly number[];
  width: number;
  height: number;
  sizes: string;
  alt: string;
  className?: string;
  isPriority?: boolean;
  toy?: "squish";
  canHold?: boolean;
}

function sourceSet(name: string, widths: readonly number[], format: "avif" | "webp"): string {
  return widths.map((width) => `/images/${name}-${width}.${format} ${width}w`).join(", ");
}

export function ResponsiveImage({
  name,
  widths,
  width,
  height,
  sizes,
  alt,
  className,
  isPriority = false,
  toy,
  canHold = true,
}: ResponsiveImageProps) {
  const largestWidth = Math.max(...widths);
  return (
    <picture>
      <source type="image/avif" srcSet={sourceSet(name, widths, "avif")} sizes={sizes} />
      <img
        className={className}
        data-toy={toy}
        data-toy-hold={canHold ? undefined : "off"}
        src={`/images/${name}-${largestWidth}.webp`}
        srcSet={sourceSet(name, widths, "webp")}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        fetchPriority={isPriority ? "high" : "auto"}
        loading={isPriority ? "eager" : "lazy"}
      />
    </picture>
  );
}
