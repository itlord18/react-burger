import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  ConstructorElement,
  DragIcon,
} from '@krgaa/react-developer-burger-ui-components';

import styles from './fillings.module.css';

export function Fillings({ uid, item, onRemove }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: uid });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <section ref={setNodeRef} style={style} className={styles.section_constructor}>
      <section
        ref={setActivatorNodeRef}
        className={styles.drag_icon}
        {...attributes}
        {...listeners}
      >
        <DragIcon type="primary" />
      </section>
      <section className={styles.constructor_element}>
        <ConstructorElement
          price={item.price}
          text={item.name}
          thumbnail={item.image}
          handleClose={() => onRemove(uid)}
        />
      </section>
    </section>
  );
}
