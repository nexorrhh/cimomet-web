import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import NotFound from "./(sitio)/not-found";
import "./(sitio)/globals.css";

export const metadata: Metadata = {
  title: "Página no encontrada | Cimomet S.A.",
  robots: { index: false, follow: false },
};

/** 404 para direcciones que no coinciden con ninguna ruta (hay dos layouts raíz: sitio y panel). */
export default function GlobalNotFound() {
  return (
    <SiteShell>
      <NotFound />
    </SiteShell>
  );
}
