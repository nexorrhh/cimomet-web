import Link from "next/link";
import { careers, mainNav, site } from "@/content/site";
import { services, serviceHref } from "@/content/services";
import { Logo } from "./logo";
import { WhatsAppLink } from "./whatsapp-link";

export function SiteFooter() {
  const { contact } = site;
  return (
    <footer data-site-footer className="bg-ink text-white/75">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-5">
          <Logo className="h-7" />
          <p className="max-w-xs text-sm leading-relaxed">{site.description}</p>
        </div>

        <nav aria-labelledby="footer-sitio">
          <h2 id="footer-sitio" className="mb-4 text-xs font-semibold uppercase tracking-widest text-white">
            Sitio
          </h2>
          <ul className="space-y-2.5 text-sm">
            {[...mainNav, { href: "/contacto", label: "Contacto" }, { href: careers.href, label: careers.label }].map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="transition-colors hover:text-white">
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-servicios">
          <h2 id="footer-servicios" className="mb-4 text-xs font-semibold uppercase tracking-widest text-white">
            Capacidades
          </h2>
          <ul className="space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={serviceHref(s)} className="transition-colors hover:text-white">
                  {s.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-white">Contacto</h2>
          <address className="space-y-2.5 text-sm not-italic">
            <WhatsAppLink className="flex items-center gap-2 hover:text-white" iconClassName="h-4 w-4 text-[#25D366]">
              <span>WhatsApp {contact.whatsapp.label}</span>
            </WhatsAppLink>
            <a href={`mailto:${contact.email}`} className="block break-all hover:text-white">
              {contact.email}
            </a>
            <p>
              {contact.address.street} ({contact.address.formerName})
              <br />
              {contact.address.city}, {contact.address.region}, {contact.address.country}
            </p>
          </address>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 px-4 py-5 text-xs text-white/55 sm:px-6">
          <p>© {site.name} · Rosario, Argentina</p>
          <p>
            <Link href="/calidad" className="hover:text-white">
              Sistema de gestión ISO 9001:2015 certificado por DNV
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
