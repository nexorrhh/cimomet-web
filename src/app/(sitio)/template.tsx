import { ViewTransition } from "react";

/**
 * El template se vuelve a montar en cada navegación: el contenido saliente
 * se desvanece y el nuevo entra con un fundido suave (ver globals.css).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      {children}
    </ViewTransition>
  );
}
