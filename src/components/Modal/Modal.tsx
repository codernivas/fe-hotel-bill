import { useEffect, useId, useRef, type ReactNode } from 'react';

interface ModalProps {
  isOpen: boolean;
  title: string;
  children: ReactNode;
  actionLabel?: string;
  onClose: () => void;
}

const Modal = ({
  isOpen,
  title,
  children,
  actionLabel = 'Got it',
  onClose
}: ModalProps) => {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) closeRef.current?.focus();
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="ey-modal__overlay"
      onClick={onClose}
      onKeyDown={(event) => event.key === 'Escape' && onClose()}
    >
      <div
        className="ey-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="ey-modal__close"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>

        <h2 id={titleId} className="ey-modal__title">{title}</h2>
        <div className="ey-modal__content">{children}</div>

        <button type="button" className="ey-modal__action" onClick={onClose}>
          {actionLabel}
        </button>
      </div>
    </div>
  );
};

export default Modal;