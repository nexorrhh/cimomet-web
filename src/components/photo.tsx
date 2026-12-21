import Image from "next/image";
import { getPhoto } from "@/content/gallery";
import type { Imagen } from "@/lib/novedades";

/**
 * Foto de la galería (por id) o subida al panel (`image`), optimizada por
 * next/image (AVIF/WebP, srcset).
 * `fill` + contenedor con relación de aspecto fija → sin CLS.
 */
export function Photo({
  id,
  image,
  sizes,
  className = "",
  imgClassName = "",
  preload = false,
  alt,
  position = "center",
}: {
  id?: string;
  image?: Imagen | null;
  sizes: string;
  className?: string;
  imgClassName?: string;
  preload?: boolean;
  alt?: string;
  position?: string;
}) {
  const p = image ? { src: image.src, title: image.alt } : id ? getPhoto(id) : null;
  if (!p) return <div className={`relative overflow-hidden bg-graphite ${className}`} />;
  return (
    <div className={`relative overflow-hidden bg-graphite ${className}`}>
      <Image
        src={p.src}
        alt={alt ?? p.title}
        fill
        sizes={sizes}
        preload={preload}
        fetchPriority={preload ? "high" : undefined}
        className={`object-cover ${imgClassName}`}
        style={{ objectPosition: position }}
      />
    </div>
  );
}
