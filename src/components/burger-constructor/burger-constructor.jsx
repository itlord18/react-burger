import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CurrencyIcon, Button } from '@krgaa/react-developer-burger-ui-components';
import { useMemo, useState } from 'react';

import { BunRows } from '@components/bun-rows/bun-rows';
import { Fillings } from '@components/fillings/fillings';
import { OrderCompositionContent } from '@components/order-composition/order-composition';
import { OrderDetailsContent } from '@components/order-details/order-details';
import { withModal } from '@hocs/with-modal/with-modal';

import styles from './burger-constructor.module.css';

export const BurgerConstructor = ({ ingredients, counts, onRemove, onReorder }) => {
  const [isCompositionOpen, setCompositionOpen] = useState(false);
  const [isOrderDetailsOpen, setOrderDetailsOpen] = useState(false);

  // Оборачиваем чистый контент в модалку
  const OrderCompositionWithModal = withModal(OrderCompositionContent);
  const OrderDetailsWithModal = withModal(OrderDetailsContent);

  const ingredientsById = useMemo(
    () => new Map(ingredients.map((i) => [i._id, i])),
    [ingredients]
  );

  const bun = ingredientsById.get(counts.bun);

  const fillings = counts.fillings
    .map(({ uid, id }) => ({ uid, item: ingredientsById.get(id) }))
    .filter(({ item }) => item);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 1 } })
  );

  const handleDragEnd = ({ active, over }) => {
    if (!over || active.id === over.id) return;

    const oldIndex = fillings.findIndex((f) => f.uid === active.id);
    const newIndex = fillings.findIndex((f) => f.uid === over.id);

    if (oldIndex !== -1 && newIndex !== -1) {
      onReorder(oldIndex, newIndex);
    }
  };

  const totalPrice = useMemo(() => {
    const bunPrice = bun ? bun.price * 2 : 0;
    const fillingsPrice = fillings.reduce((sum, { item }) => sum + item.price, 0);
    return bunPrice + fillingsPrice;
  }, [bun, fillings]);

  return (
    <section className={styles.burger_constructor}>
      <BunRows bun={bun}>
        <section className={`${styles.fillings_list} custom-scroll`}>
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            modifiers={[restrictToVerticalAxis]}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={fillings.map((f) => f.uid)}
              strategy={verticalListSortingStrategy}
            >
              {fillings.map(({ uid, item }) => (
                <Fillings key={uid} uid={uid} item={item} onRemove={onRemove} />
              ))}
            </SortableContext>
          </DndContext>
        </section>
      </BunRows>

      <section className={styles.footer}>
        <section className={`${styles.price} text text_type_digits-medium`}>
          {totalPrice}
          <CurrencyIcon type="primary" />
        </section>
        <Button onClick={() => setCompositionOpen(true)} size="large" type="primary">
          Оформить заказ
        </Button>
      </section>

      {isCompositionOpen && (
        <OrderCompositionWithModal
          title="Состав заказа"
          ingredients={ingredients}
          counts={counts}
          onPay={() => {
            setCompositionOpen(false);
            setOrderDetailsOpen(true);
          }}
          onClose={() => setCompositionOpen(false)}
        />
      )}

      {isOrderDetailsOpen && (
        <OrderDetailsWithModal onClose={() => setOrderDetailsOpen(false)} />
      )}
    </section>
  );
};
