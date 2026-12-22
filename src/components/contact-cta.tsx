import { site } from "@/content/site";
import { Pending } from "./pending";
import { WhatsAppLink } from "./whatsapp-link";

/**
 * Bloque de contacto (sección "Hablemos de tu próximo proyecto" del sitio actual).
 * El formulario se implementará con validación en servidor, antispam y aviso
 * de recepción (etapa 3/4). Mientras tanto: contacto directo, sin simular envío.
 */
export function ContactCta({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const { contact } = site;
  const Heading = headingLevel;
  return (
    <section id="contacto" aria-labelledby="contacto-titulo" data-slide data-slide-title="Contacto" className="bg-surface">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="reveal">
          <p className="flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-muted">
            <span aria-hidden="true" className="h-px w-10 bg-brand" />
            Contacto
          </p>
          <Heading
            id="contacto-titulo"
            className="mt-5 text-3xl leading-[1.12] font-medium tracking-[-0.02em] text-balance md:text-[2.75rem]"
          >
            Consultas y cotizaciones
          </Heading>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Escribinos con una breve descripción del proyecto, el alcance y los plazos
            estimados.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${contact.email}?subject=${encodeURIComponent("Consulta de proyecto")}`}
              className="inline-flex h-12 items-center gap-2 bg-brand px-6 font-semibold text-white transition-colors hover:bg-brand-strong"
            >
              Escribir a Cimomet <span aria-hidden="true">↗</span>
            </a>
            <WhatsAppLink
              className="inline-flex h-12 items-center gap-2 border border-ink px-6 font-semibold transition-colors hover:bg-ink hover:text-white"
              iconClassName="h-5 w-5 text-[#1DA851]"
            >
              <span>WhatsApp</span>
            </WhatsAppLink>
          </div>
        </div>

        <div className="reveal border border-line bg-paper p-8">
          <h3 className="text-sm font-semibold uppercase tracking-widest">
            Datos de contacto
            <Pending note={contact.note} />
          </h3>
          <dl className="mt-6 space-y-5 text-base">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-muted">WhatsApp</dt>
              <dd className="mt-1">
                <WhatsAppLink
                  className="inline-flex items-center gap-2 font-semibold hover:text-brand"
                  iconClassName="h-5 w-5 text-[#1DA851]"
                />
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-muted">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${contact.email}`} className="font-semibold break-all hover:text-brand">
                  {contact.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-muted">Dirección</dt>
              <dd className="mt-1">
                {contact.address.street}{" "}
                <span className="text-muted">({contact.address.formerName})</span>
                <br />
                {contact.address.city}, {contact.address.region}, {contact.address.country}
                <br />
                <a
                  href={contact.mapsUrl}
                  className="mt-2 inline-block text-sm font-semibold text-brand underline-offset-4 hover:underline"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Ver ubicación en Maps <span aria-hidden="true">↗</span>
                  <span className="sr-only">(abre en una pestaña nueva)</span>
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
