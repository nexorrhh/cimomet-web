import type { Metadata } from "next";
import { CertificationCard } from "@/components/certification-card";
import { ContactCta } from "@/components/contact-cta";
import { PageHero } from "@/components/page-hero";
import { QualitySteps } from "@/components/quality-steps";
import { SectionHeading } from "@/components/section-heading";
import { departments } from "@/content/company";
import { sitePhotos } from "@/content/gallery";
import { certification, qualityPending, qualityPolicy } from "@/content/quality";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Calidad",
  description:
    "Sistema de gestión de calidad de Cimomet S.A., certificado ISO 9001:2015 por DNV desde 2008: certificado, política de calidad, trazabilidad, ensayos y Data Book.",
  alternates: { canonical: "/calidad" },
};

const isDev = process.env.NODE_ENV === "development";

function fmtMonth(yyyyMm: string) {
  return new Intl.DateTimeFormat("es-AR", { month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${yyyyMm}-01T00:00:00Z`),
  );
}

export default function CalidadPage() {
  const dept = departments.find((d) => d.id === "calidad")!;
  const qa = services.find((s) => s.slug === "aseguramiento-de-calidad")!;

  return (
    <>
      <PageHero
        title="Calidad en cada etapa."
        eyebrow="Calidad"
        intro="Sistema de gestión certificado ISO 9001:2015 por DNV desde 2008. Trazabilidad y control desde el material hasta el despacho."
        crumbs={[{ label: "Calidad" }]}
        photoId={sitePhotos.qualityTanks}
      />

      {isDev && qualityPending.length > 0 ? (
        <aside className="border-b border-amber-300 bg-amber-50">
          <div className="mx-auto max-w-7xl px-4 py-5 text-sm text-amber-950 sm:px-6">
            <p className="font-bold">Faltan datos para completar esta página (aviso solo en desarrollo):</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {qualityPending.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </aside>
      ) : null}

      {/* Sistema de gestión */}
      <section aria-labelledby="sgc-titulo" className="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-[1fr_1.3fr] lg:gap-20 lg:py-28">
        <SectionHeading eyebrow="Sistema de gestión" id="sgc-titulo" title="Un mismo estándar para toda la empresa.">
          <p>{dept.paragraphs[1]}</p>
        </SectionHeading>
        <div className="reveal space-y-5 text-lg leading-relaxed text-muted">
          {qa.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>

      {/* Certificado: solo con datos reales y vigente */}
      {certification ? (
        <section aria-label="Certificación" className="bg-surface">
          <div className="reveal mx-auto max-w-7xl px-4 py-20 sm:px-6">
            <CertificationCard cert={certification} />
          </div>
        </section>
      ) : null}

      <QualitySteps />

      {/* Política de calidad */}
      {qualityPolicy ? (
        <section aria-labelledby="politica-titulo" className="bg-paper">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
            <SectionHeading eyebrow="Política de calidad" id="politica-titulo" title="Nuestro compromiso.">
              <p className="text-sm">
                Revisión {qualityPolicy.version} ({fmtMonth(qualityPolicy.approvedAt)}) · Aprobada por{" "}
                {qualityPolicy.approvedBy}
              </p>
            </SectionHeading>
            <div className="reveal">
              <div className="space-y-5 text-lg leading-relaxed text-muted">
                {qualityPolicy.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              {qualityPolicy.commitments.length > 0 ? (
                <ul className="mt-8 divide-y divide-line border-y border-line">
                  {qualityPolicy.commitments.map((c) => (
                    <li key={c} className="flex gap-4 py-4 text-lg font-semibold">
                      <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 bg-brand" />
                      {c}
                    </li>
                  ))}
                </ul>
              ) : null}
              {qualityPolicy.pdf ? (
                <a
                  href={qualityPolicy.pdf}
                  download
                  className="mt-8 inline-flex h-12 items-center gap-2 border border-ink px-6 font-semibold transition-colors hover:bg-ink hover:text-white"
                >
                  Descargar política (PDF) <span aria-hidden="true">↓</span>
                </a>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      <ContactCta />
    </>
  );
}
