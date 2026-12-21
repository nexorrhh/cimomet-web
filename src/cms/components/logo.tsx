/* Marca de Cimomet en el panel (login y menú). El logo tiene texto blanco: va sobre fondo oscuro. */
export function Logo() {
  return (
    <div style={{ background: "#16181b", padding: "18px 26px", borderRadius: 4, display: "inline-block" }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- componente del panel, fuera de next/image */}
      <img src="/logo-cimomet.png" alt="Cimomet S.A." width={276} height={35} />
    </div>
  );
}

export function Icon() {
  return (
    <span
      aria-hidden="true"
      style={{ display: "inline-block", width: 26, height: 26, borderRadius: 4, background: "#e30027" }}
    />
  );
}
