'use client';

import { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';
import { wrapDialogFocus } from '@/lib/utils';

export default function Modal({ isOpen, onClose, title, children, maxWidth = 'max-w-2xl' }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const dialog = dialogRef.current;
    dialog.showModal();
    document.documentElement.classList.add('rl-scroll-lock');
    return () => {
      if (dialog.open) dialog.close();
      document.documentElement.classList.remove('rl-scroll-lock');
    };
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      className={`studio-dialog ${maxWidth}`}
      aria-labelledby={title ? titleId : undefined}
      onKeyDown={wrapDialogFocus}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
        }
      }}
      data-lenis-prevent
    >
      <div className="studio-dialog__header">
        {title && <h2 id={titleId}>{title}</h2>}
        <button type="button" aria-label="Close dialog" autoFocus onClick={onClose}>
          <X aria-hidden="true" size={22} />
        </button>
      </div>
      <div className="pt-5">{children}</div>
    </dialog>
  );
}
