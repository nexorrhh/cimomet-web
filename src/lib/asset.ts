/**
 * Ruta de un archivo de /public. Normalmente no cambia nada; en la versión
 * estática para GitHub Pages (que vive en una subcarpeta) antepone esa carpeta.
 */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
