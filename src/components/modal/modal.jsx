// components/modal/modal.jsx
import { CloseIcon } from '@krgaa/react-developer-burger-ui-components';
import { useEffect } from 'react';
import ReactDOM from 'react-dom';

import { ModalOverlay } from '@/components/modal-overlay/modal-overlay';

import styles from './modal.module.css';

const modalRoot = document.getElementById('react-modal');

export function Modal({ title, onClose, children }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!modalRoot) return null;

  return ReactDOM.createPortal(
    <>
      <ModalOverlay onClick={onClose} />
      <section className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <section className={styles.header}>
          {title ? (
            <h2 className={`${styles.title} text text_type_main-large`}>{title}</h2>
          ) : (
            <span />
          )}
          <button type="button" className={styles.close} onClick={onClose}>
            <CloseIcon type="primary" />
          </button>
        </section>
        {children}
      </section>
    </>,
    modalRoot
  );
}
