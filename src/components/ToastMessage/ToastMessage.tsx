import type { ReactNode } from 'react';


export type ToastVariant = 'offline' | 'online' | 'info';

export interface ToastAction {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

interface ToastMessageProps {
  variant?: ToastVariant;
  title?: string;
  message: string;
  actions?: ToastAction[];
  onClose?: () => void;
}

export const ToastContainer = ({ children }: { children: ReactNode }) => (
  <div className="toast-container" aria-live="polite">
    {children}
  </div>
);

const ToastMessage = ({
  variant = 'info',
  title,
  message,
  actions,
  onClose
}: ToastMessageProps) => (
  <div className={`toast toast--${variant}`}>
    <div className="toast__body">
      <div className="toast__text">
        {title && <strong className="toast__title">{title}</strong>}
        <span className="toast__message">{message}</span>
      </div>

      {onClose && (
        <button
          type="button"
          className="ey-button ey-button--nobg"
          onClick={onClose}
          aria-label="Dismiss notification"
        >
          ×
        </button>
      )}
    </div>

    {actions && actions.length > 0 && (
      <div className="toast__actions">
        {actions.map((action, index) => (
          <button
            key={index}
            type="button"
            className={`ey-button ey-button--${index === 0 ? 'primary' : 'secondary'}`}
            onClick={action.onClick}
            disabled={action.disabled}
          >
            {action.label}
          </button>
        ))}
      </div>
    )}
  </div>
);

export default ToastMessage;