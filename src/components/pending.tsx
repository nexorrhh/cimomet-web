/**
 * Marca discreta de contenido pendiente de validación (punto ámbar con tooltip).
 * Solo se muestra en desarrollo (`next dev`); en build de producción no se renderiza.
 * Los datos sin validar deben aprobarse o retirarse antes del lanzamiento.
 */
export function Pending({ note }: { note?: string }) {
  if (process.env.NODE_ENV !== "development") return null;
  return (
    <span
      className="ml-1.5 inline-block h-2 w-2 translate-y-[-0.4em] rounded-full bg-amber-400 align-middle ring-2 ring-amber-400/30"
      title={`Pendiente de validación${note ? `: ${note}` : ""}`}
    >
      <span className="sr-only">(pendiente de validación{note ? `: ${note}` : ""})</span>
    </span>
  );
}
