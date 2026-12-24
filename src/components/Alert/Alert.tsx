import type { ReactNode } from 'react';


export type AlertVariant = 'error' | 'success' | 'warning' | 'info';

interface AlertProps {
  variant?: AlertVariant;
  children: ReactNode;
  className?: string;
}

const Alert = ({ variant = 'info', children, className = '' }: AlertProps) => (
  <div
    className={`ey-alert ey-alert--${variant} ${className}`.trim()}
    role={variant === 'error' ? 'alert' : 'status'}
  >
    {children}
  </div>
);

export default Alert;