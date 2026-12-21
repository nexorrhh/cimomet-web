import Image from "next/image";
import { type JSXConvertersFunction, RichText } from "@payloadcms/richtext-lexical/react";
import type { Novedad } from "@/payload-types";

type Upload = { url?: string | null; alt?: string | null; width?: number | null; height?: number | null; sizes?: { grande?: { url?: string | null; width?: number | null; height?: number | null } } };

/** Fotos insertadas en el texto: next/image (AVIF/WebP, tamaños responsive) con su descripción. */
const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  upload: ({ node }) => {
    const v = node.value as Upload | string | number;
    if (!v || typeof v !== "object") return null;
    const src = v.sizes?.grande?.url || v.url;
    if (!src) return null;
    const width = v.sizes?.grande?.width || v.width || 1600;
    const height = v.sizes?.grande?.height || v.height || 1000;
    return (
      <figure className="reveal -mx-4 sm:mx-0">
        <Image src={src} alt={v.alt ?? ""} width={width} height={height} sizes="(min-width: 768px) 768px, 100vw" className="h-auto w-full" />
        {v.alt ? <figcaption className="mt-2 px-4 text-sm text-muted sm:px-0">{v.alt}</figcaption> : null}
      </figure>
    );
  },
});

/** Contenido cargado en el panel, con la tipografía del sitio (estilos en globals.css → .rich). */
export function RichContent({ data, className = "" }: { data: Novedad["contenido"]; className?: string }) {
  return <RichText data={data} converters={converters} className={`rich ${className}`} disableContainer={false} />;
}
