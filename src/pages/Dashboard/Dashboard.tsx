import { useState } from "react";
import {
  BUSY_TABLES,
  inr,
  ORDER_TOTALS,
  SALES,
  TICKETS,
  TOP_DISHES,
  type OrderType,
  type Period,
} from "./dashboardData";
import DashboardCard from "../../components/DashboardCard/DashboardCard";
import BarChart from "../../components/Barchart/BarChart";
import { useNavigate } from "react-router-dom";

interface Props {
  isAdmin: boolean;
  userName?: string;
  onNavigate?: (page: "users" | "menu") => void;
}

export default function Dashboard({
  isAdmin,
  userName = "there",
  onNavigate,
}: Props) {
  const navigate = useNavigate();

  const [period, setPeriod] = useState<Period>("weekly");
  const [filter, setFilter] = useState<OrderType | "All">("All");
  const tickets = TICKETS.filter((t) => filter === "All" || t.type === filter);
  const allOrders = ORDER_TOTALS.reduce((sum, o) => sum + o.orders, 0);
  const data = SALES[period];
  const total = data.reduce((sum, [, v]) => sum + v, 0);

  return (
    <main className="ey-dash">
      <header className="ey-dash__head">
        <h1>Hello, {userName}</h1>
        <p>
          {new Date().toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
          })}
        </p>
      </header>

      <div className="ey-dash__grid">
        <DashboardCard
          title="Today’s sales"
          area="today"
          isAdmin={isAdmin}
          adminOnly
        >
          <strong>{inr(28450)}</strong>
          <p>12% more than yesterday</p>
        </DashboardCard>
        <DashboardCard title="Orders today" area="orders" isAdmin={isAdmin}>
          <strong>86</strong>
          <p>{TICKETS.length} in the kitchen now</p>
        </DashboardCard>
        <DashboardCard
          title="Average bill"
          area="average"
          isAdmin={isAdmin}
          adminOnly
        >
          <strong>{inr(331)}</strong>
          <p>Across 86 orders</p>
        </DashboardCard>

        <DashboardCard title="Orders by type" area="types" isAdmin={isAdmin}>
          <p>
            Total orders: <b>{allOrders}</b>
          </p>
          <ul className="ey-types">
            {ORDER_TOTALS.map((o) => (
              <li key={o.type} className={`is-${o.type.toLowerCase()}`}>
                <span>{o.type}</span>
                <b>{o.orders}</b>
              </li>
            ))}
          </ul>
        </DashboardCard>

        <DashboardCard title="Kitchen rail" area="rail" isAdmin={isAdmin}>
          <div className="ey-dash__tabs">
            {(["All", ...ORDER_TOTALS.map((o) => o.type)] as const).map((f) => (
              <button
                type="button"
                key={f}
                aria-pressed={f === filter}
                className={`ey-button ${f === filter ? "ey-button--primary" : "ey-button--secondary"}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <ul className="ey-rail">
            {tickets.map((t) => (
              <li
                key={t.ref}
                className={`is-${t.type.toLowerCase()} ${t.mins > 20 ? "is-late" : ""}`}
              >
                <em>{t.type}</em>
                <b>{t.ref}</b>
                <span>{t.items}</span>
                <small>
                  {t.mins} min{t.mins > 20 && ", running late"}
                </small>
              </li>
            ))}
          </ul>
          {!tickets.length && (
            <p>No {filter.toLowerCase()} orders in the kitchen.</p>
          )}
        </DashboardCard>

        <DashboardCard
          title="Sales report"
          area="chart"
          isAdmin={isAdmin}
          adminOnly
        >
          <div className="ey-dash__tabs">
            {(Object.keys(SALES) as Period[]).map((p) => (
              <button
                type="button"
                className={`ey-button ${p === period ? "ey-button--primary" : "ey-button--secondary"}`}
                key={p}
                aria-pressed={p === period}
                onClick={() => setPeriod(p)}
              >
                {p}
              </button>
            ))}
          </div>
          <p>Total {inr(total)}</p>
          <BarChart data={data} format={inr} />
        </DashboardCard>

        <DashboardCard title="Tables" area="tables" isAdmin={isAdmin}>
          <p>{BUSY_TABLES.length} of 12 occupied</p>
          <div className="ey-floor">
            {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
              <span
                key={n}
                className={BUSY_TABLES.includes(n) ? "is-busy" : ""}
                title={BUSY_TABLES.includes(n) ? "Occupied" : "Free"}
              >
                {n}
              </span>
            ))}
          </div>
        </DashboardCard>

        <DashboardCard title="Top dishes today" area="dishes" isAdmin={isAdmin}>
          <ul className="ey-dishes">
            {TOP_DISHES.map(([name, count]) => (
              <li key={name}>
                <span>{name}</span>
                <b>{count}</b>
              </li>
            ))}
          </ul>
        </DashboardCard>

        <DashboardCard
          title="User details"
          area="users"
          isAdmin={isAdmin}
          adminOnly
        >
          <p>14 staff, 11 active</p>
          <button
            type="button"
            className="ey-button ey-button--primary"
            onClick={() => navigate("/users")}
          >
            Manage users
          </button>
        </DashboardCard>
        <DashboardCard title="Menu details" area="menu" isAdmin={isAdmin}>
          <p>48 dishes, 3 out of stock</p>
          <button
            type="button"
            className="ey-button ey-button--primary"
            onClick={() => onNavigate?.("menu")}
          >
            View menu
          </button>
        </DashboardCard>
      </div>
    </main>
  );
}
