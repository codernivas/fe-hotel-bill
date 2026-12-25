import type { ReactNode } from "react";

const Lock = () => (
  <svg className="ey-dash-card__lock" viewBox="0 0 24 24" role="img" aria-label="Admin only">
    <path d="M7 10V7a5 5 0 0 1 10 0v3h1a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h1Zm2 0h6V7a3 3 0 0 0-6 0v3Z" />
  </svg>
);

interface CardProps {
  title: string;
  area: string;
  adminOnly?: boolean;
  isAdmin: boolean;
  children: ReactNode;
}

// Locked content is never rendered for non-admins, only a placeholder
const DashboardCard = ({ title, area, adminOnly, isAdmin, children }: CardProps) => (
  <section className={`ey-dash-card ey-dash-card--${area}`}>
    <h2>{title} {adminOnly && <Lock />}</h2>
    {adminOnly && !isAdmin ? <p className="ey-dash-card__locked">Only an admin can see this. Ask your admin for access.</p> : children}
  </section>
);

export default DashboardCard;