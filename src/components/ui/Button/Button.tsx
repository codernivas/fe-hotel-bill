import type { ButtonHTMLAttributes } from "react";
import "./Button.scss";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "soft" | "danger";
  selected?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
}

export function Button({
  variant = "secondary",
  selected,
  loading,
  fullWidth,
  disabled,
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const classes = [
    "btn",
    `btn--${variant}`,
    selected && "is-selected",
    loading && "is-loading",
    fullWidth && "btn--full",
    className,
  ];
  return (
    <button
      type="button"
      className={classes.filter(Boolean).join(" ")}
      disabled={disabled || loading}
      aria-pressed={selected}
      aria-busy={loading}
      {...rest}
    >
      {loading && <span className="btn__spinner" aria-hidden />}
      {children}
    </button>
  );
}
