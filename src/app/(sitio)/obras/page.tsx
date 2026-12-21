import type { Metadata } from "next";
import { ContactCta } from "@/components/contact-cta";
import { PageHero } from "@/components/page-hero";
import { Pending } from "@/components/pending";
import { ProjectGallery } from "@/components/project-gallery";
import { categories, projects, sitePhotos } from "@/content/gallery";

export const metadata: Metadata = {
  title: "Obras realizadas",
  description:
    "Obras de Cimomet S.A. en montaje, calderería, equipos especiales, construcciones metalmecánicas, petróleo, gas y minería.",
  alternates: { canonical: "/obras" },
};

export default function ObrasPage() {
  return (
    <>
      <PageHero
        title="Obras realizadas"
        eyebrow="Portfolio"
        intro="Puertos, plantas industriales, minería y energía."
        crumbs={[{ label: "Obras" }]}
        photoId={sitePhotos.aerial}
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <p className="mb-8 text-sm text-muted">
          <Pending note="Agrupación automática por título (215 fotos → obras). Verificar identidad de cada obra, nombres de clientes y permisos de publicación." />
        </p>
        <ProjectGallery projects={projects} categories={categories} />
      </section>
      <ContactCta />
    </>
  );
}
