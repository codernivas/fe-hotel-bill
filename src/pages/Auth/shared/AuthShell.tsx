import type { ReactNode } from "react";

interface Props { title: string; subtitle: string; children: ReactNode; footer: ReactNode }

// const ticket = [["Fried Rice ×2", "₹498"], ["Chilli Paneer ×1", "₹298"], ["Hakka Noodles ×2", "₹438"]];

export default function AuthShell({ title, subtitle, children, footer }: Props) {
  return (
    <div className="auth">
      <div className="ey-card ey-card__login">
        {/* <aside className="auth__stage" aria-hidden="true">
          <p className="auth__slogan">Every order, billed in seconds.</p>
          <div className="ticket">
            <strong>Table 07</strong>
            {ticket.map(([item, price]) => <div key={item}><span>{item}</span><span>{price}</span></div>)}
            <div className="ticket__total"><span>Total</span><span>₹1,234</span></div>
          </div>
        </aside> */}
        <section className="auth__panel">
          <h1>{title}</h1>
          <p className="auth__subtitle">{subtitle}</p>
          {children}
          <p className="auth__footer">{footer}</p>
        </section>
      </div>
    </div>
  );
}
