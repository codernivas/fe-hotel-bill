import { useId, type InputHTMLAttributes } from "react";
import "./TextField.scss";

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hideLabel?: boolean;
  error?: string;
  success?: string;
  helper?: string;
}

export function TextField({
  label,
  hideLabel,
  error,
  success,
  helper,
  className = "",
  ...rest
}: TextFieldProps) {
  const id = useId();
  const message = error || success || helper;
  const state = error ? "is-error" : success ? "is-success" : "";
  return (
    <div className={`field ${state} ${className}`}>
      <label
        htmlFor={id}
        className={
          hideLabel ? "field__label field__label--hidden" : "field__label"
        }
      >
        {label}
      </label>
      <input
        id={id}
        className="field__input"
        aria-invalid={!!error}
        aria-describedby={message ? `${id}-msg` : undefined}
        {...rest}
      />
      {message && (
        <span id={`${id}-msg`} className="field__message">
          {message}
        </span>
      )}
    </div>
  );
}
