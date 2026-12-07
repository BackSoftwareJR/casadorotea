import { photoSrcSet, photoVariants, type PhotoName } from "@/lib/photos";

type OptImgProps = {
  name: PhotoName;
  alt: string;
  width: number;
  height: number;
  widths: number[];
  sizes: string;
  priority?: boolean;
  className?: string;
  fill?: boolean;
};

/** Varianti AVIF e WebP già tagliate, emesse in /_next/static/media. */
export function OptImg({ name, alt, width, height, widths, sizes, priority = false, className = "", fill = false }: OptImgProps) {
  const imgClass = fill ? `absolute inset-0 h-full w-full object-cover ${className}` : className;
  const fallback = photoVariants(name, "webp", widths).at(-1);
  return (
    <picture className={fill ? "absolute inset-0 block h-full w-full" : "block"}>
      <source type="image/avif" srcSet={photoSrcSet(name, "avif", widths)} sizes={sizes} />
      <source type="image/webp" srcSet={photoSrcSet(name, "webp", widths)} sizes={sizes} />
      <img
        src={fallback?.src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        className={imgClass}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
      />
    </picture>
  );
}
