import Link from "next/link";
import { careers, mainNav, site } from "@/content/site";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";
import { WhatsAppLink } from "./whatsapp-link";

/**
 * Header fijo: acompaña todo el desplazamiento con los datos de contacto
 * siempre visibles. Se vuelve más sólido al bajar (CSS .header-scroll).
 */
export function SiteHeader() {
  const { contact } = site;
  return (
    <header
      className="header-scroll sticky top-0 z-40 bg-ink/95 text-white backdrop-blur-md"
      style={{ viewTransitionName: "site-header" }}
    >
      {/* Barra de contacto */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4 text-xs text-white/75 sm:px-6">
          <div className="flex min-w-0 items-center gap-5">
            <WhatsAppLink className="flex items-center gap-1.5 hover:text-white" iconClassName="h-3.5 w-3.5 text-[#25D366]">
              <span>
                <span className="font-semibold text-white">WhatsApp</span>
                <span className="hidden sm:inline"> {contact.whatsapp.label}</span>
              </span>
            </WhatsAppLink>
            <a href={`mailto:${contact.email}`} className="hidden items-center gap-1.5 hover:text-white sm:flex">
              <MailIcon />
              <span>{contact.email}</span>
            </a>
            <span className="hidden items-center gap-1.5 lg:flex">
              <PinIcon />
              {contact.address.street} · {contact.address.city}, {contact.address.region}
            </span>
          </div>
          <Link
            href={careers.href}
            className="shrink-0 font-semibold text-white underline decoration-brand decoration-2 underline-offset-4 hover:text-steel"
          >
            {careers.label}
          </Link>
        </div>
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Logo className="h-7 sm:h-8" />

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-5 text-sm font-semibold xl:gap-7">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="relative py-2 text-white/85 transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300 hover:text-white hover:after:scale-x-100"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contacto"
                className="inline-flex h-11 items-center bg-brand px-5 text-white transition-colors hover:bg-brand-strong"
              >
                Solicitar cotización
              </Link>
            </li>
          </ul>
        </nav>

        <MobileNav
          items={[...mainNav, { href: careers.href, label: careers.label }, { href: "/contacto", label: "Contacto" }]}
        />
      </div>

      {/* Progreso de desplazamiento */}
      <div aria-hidden="true" className="scroll-progress absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-brand" />
    </header>
  );
}

function MailIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth={2}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 6-10 7L2 6" />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth={2}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
