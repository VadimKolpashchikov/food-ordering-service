import { NavLink } from 'react-router';
import routes from '../../router/routes.ts';
import styles from './SideMenu.module.scss';
import Button from '../UI/Button/Button';
import CartSvg from '@/assets/svg/cart.svg?react';
import MenuSvg from '@/assets/svg/menu.svg?react';
import PowerSvg from '@/assets/svg/power.svg?react';
import cn from 'classnames';
import { userActions } from '@/store/slices/user.slice.ts';
import { useAppDispatch, useAppStore } from '@/store/hooks/index.ts';
import type { CartProduct } from '@/store/slices/cart.slice.ts';

export default function SideMenu() {
  const profile = useAppStore((store) => store.user.profile);
  const dispatch = useAppDispatch();
  const cartItemsCount = useAppStore((state) => (Object.values(state.cart.items) as CartProduct[])
    .reduce((acc: number, { count }: CartProduct) => acc + count, 0),
  );

  return (
    <div className={styles['side-menu']}>
      <div className={styles['side-menu__user-info']}>
        <div className={styles['side-menu__user-avatar']}>
          <img src="/images/user-avatar.png" alt="User avatar" />
        </div>
        <p className={styles['side-menu__user-name']}>
          {profile?.name}
        </p>
        <p className={styles['side-menu__user-email']}>
          {profile?.email}
        </p>
      </div>

      <div className={styles['side-menu__menu-items']}>
        <NavLink className={({ isActive }) => cn(
          styles['side-menu__menu-item'],
          { [styles.active]: isActive },
        )} to={routes.main.path}
        >
          <MenuSvg />
          Меню
        </NavLink>
        <NavLink className={({ isActive }) => cn(
          styles['side-menu__menu-item'],
          { [styles.active]: isActive },
        )} to={routes.cart.path}
        >
          <CartSvg />
          Корзина
          {!!cartItemsCount && (
            <div className={styles['side-menu__menu-item-counter']}>
              {cartItemsCount}
            </div>
          )}
        </NavLink>
      </div>

      <div className={styles['side-menu__actions']}>
        <Button
          size="m"
          icon="start"
          className={styles['exit-action']}
          type="button"
          onClick={() => dispatch(userActions.logout())}
        >
          <PowerSvg />
          Выйти
        </Button>
      </div>
    </div>
  );
}
