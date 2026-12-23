import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import "./Select.scss";

export interface SelectOption {
  value: string;
  label: string;
  icon?: string;
  description?: string;
  disabled?: boolean;
}

export interface SelectProps {
  label: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  loading?: boolean;
  clearable?: boolean;
  error?: string;
  success?: string;
  helper?: string;
}

export function Select({ label, options, value, onChange, placeholder = "Select", disabled, loading, clearable, error, success, helper }: SelectProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [up, setUp] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const selected = options.find((o) => o.value === value);
  const message = error || success || helper;
  const off = disabled || loading;
  const expanded = open && !off;
  const enabled = options.map((o, i) => (o.disabled ? -1 : i)).filter((i) => i >= 0);

  useEffect(() => {
    if (expanded) document.getElementById(`${id}-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [expanded, active, id]);

  const show = () => {
    const box = button.current!.getBoundingClientRect();
    setUp(window.innerHeight - box.bottom < 260 && box.top > 260);
    const current = options.findIndex((o) => o.value === value && !o.disabled);
    setActive(current >= 0 ? current : enabled[0] ?? -1);
    setOpen(true);
  };

  const pick = (option: SelectOption) => {
    if (option.disabled) return;
    onChange(option.value);
    setOpen(false);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Tab") return setOpen(false);
    if (e.key === "Escape") {
      if (expanded) { e.preventDefault(); setOpen(false); }
      return;
    }
    if (["ArrowDown", "ArrowUp", "Home", "End", "Enter", " "].includes(e.key)) {
      e.preventDefault();
      if (!expanded) return show();
      if (e.key === "Enter" || e.key === " ") return options[active] && pick(options[active]);
      const at = enabled.indexOf(active);
      const next = e.key === "Home" ? 0 : e.key === "End" ? enabled.length - 1
        : (at + (e.key === "ArrowDown" ? 1 : -1) + enabled.length) % enabled.length;
      return setActive(enabled[next] ?? -1);
    }
    if (e.key.length === 1) {
      const match = enabled.find((i) => options[i].label.toLowerCase().startsWith(e.key.toLowerCase()));
      if (match !== undefined) { if (!expanded) show(); setActive(match); }
    }
  };

  const classes = ["select", expanded && "is-open", up && "is-up", error ? "is-error" : success && "is-success"];

  return (
    <div className={classes.filter(Boolean).join(" ")}>
      <span id={`${id}-label`} className="select__label" onClick={() => button.current?.focus()}>{label}</span>
      <div className="select__anchor">
        <button ref={button} type="button" role="combobox" className="select__trigger" disabled={off}
          aria-expanded={expanded} aria-controls={`${id}-list`} aria-labelledby={`${id}-label`}
          aria-activedescendant={expanded && active >= 0 ? `${id}-${active}` : undefined}
          aria-describedby={message ? `${id}-msg` : undefined} aria-invalid={!!error} aria-busy={loading}
          onClick={() => (expanded ? setOpen(false) : show())} onKeyDown={onKeyDown} onBlur={() => setOpen(false)}>
          {selected?.icon && <span className="select__icon" aria-hidden>{selected.icon}</span>}
          <span className={selected ? "select__value" : "select__value is-placeholder"}>
            {loading ? "Loading..." : selected?.label ?? placeholder}
          </span>
          <span className={loading ? "select__spinner" : "select__chevron"} aria-hidden />
        </button>
        {clearable && selected && !off && (
          <button type="button" className="select__clear" aria-label={`Clear ${label}`} onClick={() => onChange("")}>×</button>
        )}
        {expanded && (
          <ul id={`${id}-list`} role="listbox" aria-labelledby={`${id}-label`} className="select__list"
            onMouseDown={(e) => e.preventDefault()}>
            {!options.length && <li className="select__empty">No options</li>}
            {options.map((o, i) => (
              <li key={o.value} id={`${id}-${i}`} role="option" aria-selected={o.value === value} aria-disabled={o.disabled}
                className={i === active ? "select__option is-active" : "select__option"}
                onMouseEnter={() => !o.disabled && setActive(i)} onClick={() => pick(o)}>
                {o.icon && <span className="select__icon" aria-hidden>{o.icon}</span>}
                <span className="select__text">{o.label}{o.description && <small>{o.description}</small>}</span>
                {o.value === value && <span aria-hidden>✓</span>}
              </li>
            ))}
          </ul>
        )}
      </div>
      {message && <span id={`${id}-msg`} className="select__message">{message}</span>}
    </div>
  );
}
