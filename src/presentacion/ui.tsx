import { type PropsWithChildren, type ReactNode, useEffect, useId, useRef } from 'react';

export function DeckBrand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="deck-brand">
      <span className="deck-book" data-compact={compact} aria-hidden="true">
        <span />
        <span />
      </span>
      <span>AyniEstudio</span>
    </div>
  );
}

export function Choices({ options, active, onSelect, label }: {
  options: readonly string[];
  active: number;
  onSelect: (index: number) => void;
  label: string;
}) {
  return (
    <div className="deck-choices" role="group" aria-label={label}>
      {options.map((option, index) => (
        <button
          type="button"
          key={option}
          aria-pressed={active === index}
          onClick={() => onSelect(index)}>
          {option}
        </button>
      ))}
    </div>
  );
}

export function SlideDialog({ title, children, onClose, action, dismissLabel = 'Cerrar' }: PropsWithChildren<{
  title: string;
  onClose: () => void;
  action?: ReactNode;
  dismissLabel?: string;
}>) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const element = dialog.current;
    if (!element || element.open) return;
    element.showModal();
  }, []);

  function dismiss() {
    dialog.current?.close();
    onClose();
  }

  return (
    <dialog
      className="deck-dialog"
      ref={dialog}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}>
      <h2 id={titleId}>{title}</h2>
      {children}
      <div className="deck-actions deck-dialog-actions">
        <button type="button" onClick={dismiss}>{dismissLabel}</button>
        {action}
      </div>
    </dialog>
  );
}
