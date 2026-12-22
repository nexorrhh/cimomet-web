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
      <p
        className={`flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.24em] ${inverted ? "text-steel" : "text-muted"}`}
      >
        <span aria-hidden="true" className="h-px w-10 bg-brand" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-5 text-3xl leading-[1.12] font-medium tracking-[-0.02em] text-balance md:text-[2.75rem] ${inverted ? "text-white" : "text-ink"}`}
      >
        {title}
      </h2>
      {children ? (
        <div className={`mt-5 max-w-xl text-lg leading-relaxed ${inverted ? "text-white/75" : "text-muted"}`}>{children}</div>
      ) : null}
    </div>
  );
}
