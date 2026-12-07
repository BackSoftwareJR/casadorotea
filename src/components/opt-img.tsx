import { photoVariants, type PhotoName } from "@/lib/photos";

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
  /** smallest: solo la miniatura. largest: solo il file grande, da montare quando serve. */
  only?: "smallest" | "largest";
};

/** Varianti AVIF e WebP già tagliate, emesse in /_next/static/media. */
export function OptImg({ name, alt, width, height, widths, sizes, priority = false, className = "", fill = false, only }: OptImgProps) {
  const imgClass = fill ? `absolute inset-0 h-full w-full object-cover ${className}` : className;
  const webp = photoVariants(name, "webp", only ? [] : widths);
  const avif = photoVariants(name, "avif", only ? [] : widths);
  const webpSet = only === "smallest" ? webp.slice(0, 1) : only === "largest" ? webp.slice(-1) : webp;
  const avifSet = only === "smallest" ? avif.slice(0, 1) : only === "largest" ? avif.slice(-1) : avif;
  const fallback = webpSet.at(-1);
  return (
    <picture className={fill ? "absolute inset-0 block h-full w-full" : "block"}>
      <source type="image/avif" srcSet={avifSet.map((img) => `${img.src} ${img.width}w`).join(", ")} sizes={sizes} />
      <source type="image/webp" srcSet={webpSet.map((img) => `${img.src} ${img.width}w`).join(", ")} sizes={sizes} />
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
