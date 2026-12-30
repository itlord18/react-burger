import styles from './modal-overlay.module.css';

export function ModalOverlay({ onClick }) {
  return <section className={styles.overlay} onClick={onClick} />;
}
