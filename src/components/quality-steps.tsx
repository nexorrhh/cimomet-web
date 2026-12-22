import Link from "next/link";
import { departments } from "@/content/company";
import { CertificationBadge } from "./certification-badge";
import { SectionHeading } from "./section-heading";

const quality = departments.find((d) => d.id === "calidad")!;

/** "La importancia de la calidad": certificación + 8 etapas de control. */
export function QualitySteps({ withLink = false }: { withLink?: boolean }) {
  return (
    <section id="calidad" aria-labelledby="calidad-titulo" data-slide data-slide-title="Calidad" className="bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Calidad" title="Control en cada etapa" id="calidad-titulo">
              <p>
                Sistema de gestión certificado ISO 9001:2015. Trazabilidad desde la recepción del material
                hasta el despacho.
              </p>
            </SectionHeading>
            <div className="reveal mt-10">
              <CertificationBadge />
            </div>
            {withLink ? (
              <p className="reveal mt-8">
                <Link
                  href="/calidad"
                  className="text-sm font-semibold underline decoration-brand decoration-2 underline-offset-4 hover:text-brand"
                >
                  Política y certificación →
                </Link>
              </p>
            ) : null}
          </div>

          <ol className="grid border-t border-line sm:grid-cols-2 sm:gap-x-10">
            {quality.list.map((step, i) => (
              <li key={step} className="reveal flex gap-5 border-b border-line py-5">
                <span className="pt-0.5 text-sm font-medium text-brand tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <p className="text-lg leading-snug">{step.replace(/\.$/, "")}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
