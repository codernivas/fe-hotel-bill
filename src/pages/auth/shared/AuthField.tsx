import { useId, useState, type InputHTMLAttributes } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> { label: string; hint?: string }

export default function AuthField({ label, hint, type = "text", ...rest }: Props) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="auth-field">
      <label htmlFor={id}>{label}</label>
      <div className="auth-field__box">
        <input id={id} type={isPassword && visible ? "text" : type}
          aria-describedby={hint ? `${id}-hint` : undefined} {...rest} />
        {isPassword && (
          <button type="button" onClick={() => setVisible(!visible)}
            aria-label={visible ? "Hide password" : "Show password"}>
            {visible ? "Hide" : "Show"}
          </button>
        )}
      </div>
      {hint && <small id={`${id}-hint`}>{hint}</small>}
    </div>
  );
}
