import { useId, useState, type ReactNode } from "react";
import "./Toggle.scss";

export interface ToggleProps {
  checked?: boolean; // controlled
  defaultChecked?: boolean; // uncontrolled
  /** Return a promise to show a spinner until it settles. */
  onChange?: (checked: boolean) => void | Promise<unknown>;
  label?: ReactNode;
  description?: ReactNode;
  error?: string;
  disabled?: boolean;
  readOnly?: boolean;
  loading?: boolean;
  size?: "sm" | "md" | "lg";
  tone?: "primary" | "success" | "danger";
  onIcon?: ReactNode;
  offIcon?: ReactNode;
  labelPosition?: "start" | "end";
  name?: string; // submits "on" with a native form
  id?: string;
  "aria-label"?: string; // use when there is no visible label
}

export function Toggle({
  checked, defaultChecked = false, onChange, label, description, error,
  disabled, readOnly, loading, size = "md", tone = "primary",
  onIcon = "✓", offIcon = "✕", labelPosition = "end", name, id,
  "aria-label": ariaLabel,
}: ToggleProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const [inner, setInner] = useState(defaultChecked);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState("");

  const isOn = checked ?? inner;
  const busy = loading || pending;
  const message = error || failed;
  const describedBy = [description && `${inputId}-desc`, message && `${inputId}-err`].filter(Boolean).join(" ");

  const flip = async () => {
    if (busy || readOnly) return;
    const next = !isOn;
    setFailed("");
    if (checked === undefined) setInner(next);
    const result = onChange?.(next);
    if (!(result instanceof Promise)) return;
    setPending(true);
    try {
      await result;
    } catch {
      if (checked === undefined) setInner(!next); // roll back
      setFailed("Couldn't update. Try again.");
    } finally {
      setPending(false);
    }
  };

  const classes = [
    "toggle", `toggle--${size}`, `toggle--${tone}`,
    labelPosition === "start" && "toggle--start",
    disabled && "is-disabled", readOnly && "is-readonly",
    busy && "is-loading", message && "has-error",
  ].filter(Boolean).join(" ");

  return (
    <div className={classes}>
      <button
        type="button" role="switch" id={inputId} className="toggle__track"
        aria-checked={isOn} aria-label={ariaLabel} aria-busy={busy || undefined}
        aria-readonly={readOnly || undefined} aria-invalid={message ? true : undefined}
        aria-describedby={describedBy || undefined}
        disabled={disabled} onClick={flip}
      >
        <span className="toggle__thumb" aria-hidden="true">
          {busy ? <span className="toggle__spinner" /> : isOn ? onIcon : offIcon}
        </span>
      </button>
      {name && isOn && !disabled && <input type="hidden" name={name} value="on" />}
      {(label || description || message) && (
        <div className="toggle__text">
          {label && <label htmlFor={inputId} className="toggle__label">{label}</label>}
          {description && <span id={`${inputId}-desc`} className="toggle__desc">{description}</span>}
          {message && <span id={`${inputId}-err`} role="alert" className="toggle__error">{message}</span>}
        </div>
      )}
    </div>
  );
}