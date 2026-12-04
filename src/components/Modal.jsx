import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CloseIcon } from "./Icons";

let openCount = 0;

export default function Modal({ open, onClose, children }) {
  const [mounted, setMounted] = useState(open);
  const [state, setState] = useState(open ? "open" : "closed");

  useEffect(() => {
    if (open) {
      setMounted(true);
      setState("open");
      return;
    }
    if (!mounted) return;
    setState("closed");
    const t = setTimeout(() => setMounted(false), 200);
    return () => clearTimeout(t);
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!mounted) return;
    openCount += 1;
    document.body.classList.add("modal-open");
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      openCount -= 1;
      if (openCount === 0) document.body.classList.remove("modal-open");
      document.removeEventListener("keydown", onKey);
    };
  }, [mounted, onClose]);

  if (!mounted) return null;
  return createPortal(
    <>
      <div className="my-modal__overlay" data-state={state} onClick={onClose} />
      <div className="my-modal__content" data-state={state} role="dialog" aria-modal="true">
        <button className="my-modal__close-btn" aria-label="Fermer" onClick={onClose}>
          <CloseIcon />
        </button>
        {children}
      </div>
    </>,
    document.body
  );
}
