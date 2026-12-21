import Link from "next/link";
import { departments } from "@/content/company";
import { CertificationBadge } from "./certification-badge";
import { SectionHeading } from "./section-heading";

const quality = departments.find((d) => d.id === "calidad")!;

/** "La importancia de la calidad": certificación + 8 etapas de control. */
export function QualitySteps({ withLink = false }: { withLink?: boolean }) {
  return (
    <section id="calidad" aria-labelledby="calidad-titulo" className="relative overflow-hidden bg-ink text-white">
      <div aria-hidden="true" className="absolute -top-32 -right-32 h-96 w-96 rounded-full border-[48px] border-brand/10" />
      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Calidad" title="La calidad no se inspecciona al final." id="calidad-titulo" inverted>
              <p>Se controla en cada etapa, con trazabilidad desde el material hasta el despacho.</p>
            </SectionHeading>
            <div className="reveal mt-10">
              <CertificationBadge />
            </div>
            {withLink ? (
              <p className="reveal mt-8">
                <Link
                  href="/calidad"
                  className="text-sm font-semibold underline decoration-brand decoration-2 underline-offset-4 hover:text-steel"
                >
                  Política y certificación →
                </Link>
              </p>
            ) : null}
          </div>

          <ol className="grid gap-px bg-white/10 sm:grid-cols-2">
            {quality.list.map((step, i) => (
              <li key={step} className="reveal group bg-ink p-6 transition-colors hover:bg-graphite">
                <span className="text-sm font-bold text-brand">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-2 text-lg font-semibold leading-snug">{step.replace(/\.$/, "")}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
