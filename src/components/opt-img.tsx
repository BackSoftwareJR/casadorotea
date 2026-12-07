type OptImgProps = {
  /** Nome file senza estensione, dentro public/images/opt (es. IMG_0515). */
  name: string;
  alt: string;
  width: number;
  height: number;
  widths: number[];
  sizes: string;
  priority?: boolean;
  className?: string;
  fill?: boolean;
};

function srcSet(name: string, widths: number[], ext: "avif" | "webp") {
  return widths.map((w) => `/images/opt/${name}-${w}.${ext} ${w}w`).join(", ");
}

/** Foto già ridotte in AVIF e WebP. Niente ottimizzatore a runtime: su Hostinger è una chiamata al server. */
export function OptImg({ name, alt, width, height, widths, sizes, priority = false, className = "", fill = false }: OptImgProps) {
  const imgClass = fill ? `absolute inset-0 h-full w-full object-cover ${className}` : className;
  return (
    <picture className={fill ? "absolute inset-0 block h-full w-full" : "block"}>
      <source type="image/avif" srcSet={srcSet(name, widths, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(name, widths, "webp")} sizes={sizes} />
      <img
        src={`/images/opt/${name}-${widths[widths.length - 1]}.webp`}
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
