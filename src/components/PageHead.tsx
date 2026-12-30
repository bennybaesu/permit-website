import type { ReactNode } from "react";

/** The blueprint band at the top of every inner page. */
export default function PageHead({
  title,
  children,
  narrow = false,
}: {
  title: ReactNode;
  children?: ReactNode;
  narrow?: boolean;
}) {
  return (
    <header className="pagehead">
      <div className={narrow ? "container container--narrow" : "container"}>
        <h1>{title}</h1>
        {children && <p className="lead">{children}</p>}
      </div>
    </header>
  );
}
