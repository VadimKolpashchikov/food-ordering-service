import type { CartItemProps } from './CartItem.props';
import styles from './CartItem.module.scss';
import Title from '@/components/UI/Title/Title';
import ProductPrice from '@/components/product/ProductPrice/ProductPrice';
import Button from '@/components/UI/Button/Button';
import PlusSvg from '@/assets/svg/plus.svg?react';
import MinusSvg from '@/assets/svg/minus.svg?react';
import CloseSvg from '@/assets/svg/close.svg?react';
import { cartActions } from '@/store/slices/cart.slice';
import { useAppDispatch } from '@/store/hooks';

export default function CartItem({ data }: CartItemProps) {
  const dispatch = useAppDispatch();
  const increase = () => {
    dispatch(cartActions.add(data.id));
  };

  const decrease = () => {
    const { id, count } = data;
    dispatch(cartActions.setItem({ id, count: count - 1 }));
  };

  const remove = () => {
    dispatch(cartActions.remove(data.id));
  };

  return (
    <div className={styles['cart-item']}>
      <div className={styles['cart-item__image-wrap']}>
        <img src={data.image} alt={data.name} />
      </div>

      <div className={styles['cart-item__content-wrap']}>
        <div className={styles['cart-item__text-wrap']}>
          <Title className={styles['cart-item__name']} level={4}>{data.name}</Title>
          <ProductPrice className={styles['cart-item__price']} value={data.price} />
        </div>

        <div className={styles['cart-item__controls-wrap']}>
          <Button
            className={styles['cart-item__decrement']}
            size="m"
            icon="only"
            onClick={decrease}
            disabled={data.count <= 1}
          >
            <MinusSvg />
          </Button>

          <span className={styles['cart-item__count']}>
            {' '}
            {data.count < 10 ? `0${data.count}` : data.count}
            {' '}
          </span>

          <Button
            className={styles['cart-item__increment']}
            size="m"
            icon="only"
            onClick={increase}
          >
            <PlusSvg />
          </Button>

          <Button
            className={styles['cart-item__delete']}
            size="m"
            icon="only"
            onClick={remove}
          >
            <CloseSvg />
          </Button>
        </div>
      </div>
    </div>
  );
}
