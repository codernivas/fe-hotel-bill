
import React, {
  forwardRef,
  useState,
  type InputHTMLAttributes,
  type ReactNode
} from "react";

import "./Input.scss";

export type InputType =
  | "text"
  | "number"
  | "email"
  | "password";

export type InputSize =
  | "small"
  | "medium"
  | "large";

export interface InputProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    "type" | "size"
  > {
  label?: string;
  type?: InputType;
  size?: InputSize;

  error?: boolean | string;
  success?: boolean;
  focused?: boolean;

  helperText?: string;
  fullWidth?: boolean;
  rounded?: boolean;

  startAdornment?: ReactNode;
  endAdornment?: ReactNode;

  containerClassName?: string;
  inputClassName?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      type = "text",
      size = "medium",

      error = false,
      success = false,
      focused = false,

      helperText,
      fullWidth = true,
      rounded = true,

      disabled = false,
      required = false,
      readOnly = false,

      startAdornment,
      endAdornment,

      className = "",
      containerClassName = "",
      inputClassName = "",

      id,
      onFocus,
      onBlur,

      ...rest
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false);

    const inputId =
      id || `ey-input-${React.useId()}`;

    const hasError = Boolean(error);
    const errorMessage =
      typeof error === "string" ? error : undefined;

    const showHelperText =
      errorMessage || helperText;

    const inputClasses = [
      "ey-input",
      `ey-input--${size}`,
      fullWidth && "ey-input--full-width",
      rounded && "ey-input--rounded",
      disabled && "ey-input--disabled",
      readOnly && "ey-input--readonly",
      (focused || isFocused) && "ey-input--focused",
      hasError && "ey-input--error",
      success && !hasError && "ey-input--success",
      startAdornment && "ey-input--has-start",
      endAdornment && "ey-input--has-end",
      className
    ]
      .filter(Boolean)
      .join(" ");

    const handleFocus = (
      event: React.FocusEvent<HTMLInputElement>
    ) => {
      setIsFocused(true);
      onFocus?.(event);
    };

    const handleBlur = (
      event: React.FocusEvent<HTMLInputElement>
    ) => {
      setIsFocused(false);
      onBlur?.(event);
    };

    return (
      <div
        className={`ey-input-wrapper ${containerClassName}`}
      >
        {label && (
          <label
            htmlFor={inputId}
            className="ey-input-label"
          >
            {label}

            {required && (
              <span className="ey-input-required">
                *
              </span>
            )}
          </label>
        )}

        <div className={inputClasses}>
          {startAdornment && (
            <span className="ey-input-adornment ey-input-adornment--start">
              {startAdornment}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            type={type}
            disabled={disabled}
            required={required}
            readOnly={readOnly}
            className={`ey-input-field ${inputClassName}`}
            aria-invalid={hasError}
            aria-describedby={
              showHelperText
                ? `${inputId}-helper`
                : undefined
            }
            onFocus={handleFocus}
            onBlur={handleBlur}
            {...rest}
          />

          {endAdornment && (
            <span className="ey-input-adornment ey-input-adornment--end">
              {endAdornment}
            </span>
          )}
        </div>

        {showHelperText && (
          <div
            id={`${inputId}-helper`}
            className={`ey-input-helper ${
              hasError
                ? "ey-input-helper--error"
                : ""
            }`}
          >
            {hasError && (
              <span className="ey-input-error-icon">
                !
              </span>
            )}

            {errorMessage || helperText}
          </div>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
