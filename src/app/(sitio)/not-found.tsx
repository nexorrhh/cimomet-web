import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-28 text-center sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-widest text-brand">Error 404</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">Página no encontrada</h1>
      <p className="mt-4 text-lg text-muted">
        La dirección no existe o fue modificada.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-12 items-center bg-brand px-6 font-semibold text-white hover:bg-brand-strong"
      >
        Volver al inicio
      </Link>
    </section>
  );
}
