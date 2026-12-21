import type { Metadata } from "next";
import Link from "next/link";
import { ContactCta } from "@/components/contact-cta";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Consultas comerciales a Cimomet S.A., Juan XXIII 7473 (ex Biedma), Rosario, Santa Fe, Argentina.",
  alternates: { canonical: "/contacto" },
};

export default function ContactoPage() {
  return (
    <>
      <nav aria-label="Ruta de navegación" className="bg-surface">
        <ol className="mx-auto flex max-w-7xl gap-2 px-4 pt-8 text-sm text-muted sm:px-6">
          <li>
            <Link href="/" className="hover:text-ink">
              Inicio
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-ink">
            Contacto
          </li>
        </ol>
      </nav>
      <ContactCta headingLevel="h1" />
    </>
  );
}
