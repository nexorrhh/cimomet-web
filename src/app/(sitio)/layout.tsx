import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { site } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  // Prototipo: indexación desactivada hasta el lanzamiento aprobado.
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: site.name,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
