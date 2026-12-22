import type { Metadata } from "next";
import { ContactCta } from "@/components/contact-cta";
import { PageHero } from "@/components/page-hero";
import { Pending } from "@/components/pending";
import { Photo } from "@/components/photo";
import { QualitySteps } from "@/components/quality-steps";
import { SectionHeading } from "@/components/section-heading";
import { companyIntro, companyPlant, departments } from "@/content/company";
import { sitePhotos } from "@/content/gallery";
import { metrics } from "@/content/site";
import { CountUp } from "@/components/count-up";

export const metadata: Metadata = {
  title: "La Empresa",
  description:
    "Cimomet S.A.: cuarta generación de una empresa metalmecánica de Rosario con ingeniería, producción y aseguramiento de la calidad.",
  alternates: { canonical: "/empresa" },
};

const deptPhotos: Record<string, string> = {
  ingenieria: sitePhotos.engineering,
  produccion: sitePhotos.production,
};

export default function EmpresaPage() {
  const depts = departments.filter((d) => d.id !== "calidad");
  const quality = departments.find((d) => d.id === "calidad")!;

  return (
    <>
      <PageHero
        title="La empresa"
        eyebrow="Cimomet S.A."
        intro="Más de seis décadas de continuidad institucional y productiva en Rosario."
        crumbs={[{ label: "Empresa" }]}
        photoId={sitePhotos.esso}
      />

      {/* Historia */}
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:gap-20 lg:py-32">
        <SectionHeading eyebrow="Historia" title="Trabajo, calidad y cumplimiento">
          <p>
            Acero, cemento, energía, petróleo y gas: detrás de cada industria hay una obra de Cimomet.
            <Pending note="Validar trayectoria declarada y alcance por industria." />
          </p>
        </SectionHeading>
        <div className="reveal space-y-5 text-lg leading-relaxed text-muted">
          {companyIntro.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>

      {/* Planta + cifras */}
      <section aria-labelledby="planta-titulo" className="bg-surface">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:py-32">
          <div className="reveal-zoom overflow-hidden">
            <Photo id={sitePhotos.plant} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3]" />
          </div>
          <div>
            <SectionHeading eyebrow="Infraestructura" id="planta-titulo" title="Planta industrial en Rosario">
              <p>
                {companyPlant[0]}
                <Pending note="Validar superficie e infraestructura." />
              </p>
            </SectionHeading>
            <dl className="reveal mt-10 grid grid-cols-2 gap-px bg-line">
              {metrics.map((m) => (
                <div key={m.label} className="flex flex-col-reverse bg-surface py-5 pr-4">
                  <dt className="text-xs font-semibold uppercase tracking-widest text-muted">{m.label}</dt>
                  <dd className="text-3xl font-semibold tracking-tight">
                    <CountUp value={m.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Departamentos */}
      {depts.map((d, i) => (
        <section key={d.id} id={d.id} aria-labelledby={`${d.id}-titulo`} className="bg-paper">
          <div
            className={`mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:py-28 ${
              i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
            }`}
          >
            <div className="reveal-zoom overflow-hidden">
              <Photo id={deptPhotos[d.id]} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3]" />
            </div>
            <div>
              <SectionHeading eyebrow={`0${i + 1}`} id={`${d.id}-titulo`} title={d.title.replace("Departamento de ", "")}>
                <p>{d.paragraphs[0]}</p>
              </SectionHeading>
              {d.list.length > 0 ? (
                <ul className="reveal mt-8 divide-y divide-line border-y border-line">
                  {d.list.map((item) => (
                    <li key={item} className="flex items-center gap-4 py-3.5 font-semibold">
                      <span aria-hidden="true" className="h-2 w-2 shrink-0 bg-brand" />
                      {item.replace(/\.$/, "")}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="reveal mt-6 space-y-4 leading-relaxed text-muted">
                  {d.paragraphs.slice(1).map((p, k) => (
                    <p key={k}>{p}</p>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      ))}

      {/* La importancia de la calidad */}
      <QualitySteps withLink />
      <section aria-label="Política de calidad" className="bg-paper">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-20">
          {quality.paragraphs.map((p, i) => (
            <p key={i} className="reveal text-lg leading-relaxed text-muted">
              {p}
            </p>
          ))}
        </div>
      </section>

      <ContactCta />
    </>
  );
}
