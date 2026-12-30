import { ConstructorElement } from '@krgaa/react-developer-burger-ui-components';

import styles from './bun-rows.module.css';

export function BunRows({ bun, children }) {
  return (
    <>
      <section className={`${styles.section_constructor} ${styles.bun_row}`}>
        <section className={styles.constructor_element}>
          <ConstructorElement
            isLocked
            price={bun.price}
            text={`${bun.name} (верх)`}
            thumbnail={bun.image}
            type="top"
          />
        </section>
      </section>

      {children}

      <section className={`${styles.section_constructor} ${styles.bun_row}`}>
        <section className={styles.constructor_element}>
          <ConstructorElement
            isLocked
            price={bun.price}
            text={`${bun.name} (низ)`}
            thumbnail={bun.image}
            type="bottom"
          />
        </section>
      </section>
    </>
  );
}
