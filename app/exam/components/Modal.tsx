import { type ReactNode, useEffect, useRef } from "react";

interface ModalProps {
  label: string;
  className: string;
  /** "light" leaves the page readable behind the dialog; "heavy" is for decisions. */
  backdrop: "light" | "heavy";
  onClose: () => void;
  children: ReactNode;
}

/** A dialog that blocks the page until it is answered or dismissed. */
export function Modal({ label, className, backdrop, onClose, children }: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    // A dialog may mark the part that should take focus; otherwise the box itself does.
    const target = dialog?.querySelector<HTMLElement>("[data-autofocus]") ?? dialog;
    target?.focus({ preventScroll: true });
    return () => previous?.focus?.({ preventScroll: true });
  }, []);

  return (
    <div
      className={`exam-backdrop exam-backdrop--${backdrop}`}
      onPointerDown={(event) => {
        if (backdrop === "light" && event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={className}
        onKeyDown={(event) => {
          if (event.key === "Escape") onClose();
        }}
      >
        {children}
      </div>
    </div>
  );
}
