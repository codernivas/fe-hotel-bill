import type { ReactNode } from "react";
import "./Card.scss";

export function Card({
  title,
  action,
  children,
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="card">
      <header className="card__header">
        <h2>{title}</h2>
        {action}
      </header>
      {children}
    </section>
  );
}
