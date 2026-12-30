import { Modal } from '@/components/modal/modal';

export function withModal(WrappedComponent) {
  return function ModalWrapper({ title, onClose, ...rest }) {
    return (
      <Modal title={title} onClose={onClose}>
        <WrappedComponent {...rest} />
      </Modal>
    );
  };
}
