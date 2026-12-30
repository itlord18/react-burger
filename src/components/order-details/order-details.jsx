import { CheckMarkIcon } from '@krgaa/react-developer-burger-ui-components';

import styles from './order-details.module.css';

const TEST_ORDER_NUMBER = '034536';

export function OrderDetailsContent({ orderNumber = TEST_ORDER_NUMBER }) {
  return (
    <>
      <p className={`${styles.number} text text_type_digits-large`}>{orderNumber}</p>
      <p className={`${styles.label} text text_type_main-medium`}>
        идентификатор заказа
      </p>
      <section className={styles.check}>
        <CheckMarkIcon type="primary" />
      </section>
      <p className={`${styles.status} text text_type_main-default`}>
        Ваш заказ начали готовить
      </p>
      <p className={`${styles.hint} text text_type_main-default text_color_inactive`}>
        Дождитесь готовности на орбитальной станции
      </p>
    </>
  );
}
