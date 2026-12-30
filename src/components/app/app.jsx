import { Preloader } from '@krgaa/react-developer-burger-ui-components';

import { AppHeader } from '@components/app-header/app-header';
import { BurgerConstructor } from '@components/burger-constructor/burger-constructor';
import { BurgerIngredients } from '@components/burger-ingredients/burger-ingredients';
import { useBurgerConstructor } from '@hooks/useBurgerConstructor';
import { useFetch } from '@hooks/useFetch';

import styles from './app.module.css';

export const App = () => {
  const { ingredients, isLoading, error } = useFetch();
  const { counts, countById, handleAdd, handleRemove, handleReorder } =
    useBurgerConstructor(ingredients);

  if (isLoading) return <Preloader />;
  if (error) return <p>Ошибка: {error}</p>;

  return (
    <section className={styles.app}>
      <AppHeader />
      <h1 className={`${styles.title} text text_type_main-large mt-10 mb-5 pl-5`}>
        Соберите бургер
      </h1>
      <main className={`${styles.main} pl-5 pr-5`}>
        <BurgerIngredients
          ingredients={ingredients}
          counts={countById}
          onAdd={handleAdd}
        />
        <BurgerConstructor
          ingredients={ingredients}
          counts={counts}
          onRemove={handleRemove}
          onReorder={handleReorder}
        />
      </main>
    </section>
  );
};
