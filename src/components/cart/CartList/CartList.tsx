import type { CartListProps } from './CartList.props';
import styles from './CartList.module.scss';
import { useAppStore } from '@/store/hooks';
import CartItem from '../CartItem/CartItem';
import { useMemo } from 'react';
import type { IProduct } from '@/types/Product.interface';

export default function CartList({ products }: CartListProps) {
  const items = useAppStore((state) => Object.values(state.cart.items));
  const productsMap = useMemo<Record<number, IProduct>>(() => {
    return products.reduce((acc, product) => {
      return { ...acc, [product.id]: product };
    }, {});
  }, [products]);

  return (
    <div className={styles['cart-list']}>
      {items.map((item) => (Boolean(productsMap[item.id]) && (
        <CartItem key={item.id} data={{ ...productsMap[item.id], count: item.count }} />
      )))}
    </div>
  );
}
