export function SectionHeading({
  eyebrow,
  title,
  id,
  inverted = false,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  id?: string;
  inverted?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className="reveal max-w-2xl">
      <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-brand">
        <span aria-hidden="true" className="h-0.5 w-8 bg-brand" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-4 text-3xl font-extrabold tracking-tight text-balance md:text-5xl ${inverted ? "text-white" : "text-ink"}`}
      >
        {title}
      </h2>
      {children ? (
        <div className={`mt-5 text-lg leading-relaxed ${inverted ? "text-white/75" : "text-muted"}`}>{children}</div>
      ) : null}
    </div>
  );
}
