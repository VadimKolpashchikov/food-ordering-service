import CartList from '@/components/cart/CartList/CartList';
import Title from '@/components/UI/Title/Title';
import { PREFIX } from '@/const/API';
import ColumnPageLayout from '@/router/components/layouts/ColumnPageLayout/ColumnPageLayout';
import { useAppStore } from '@/store/hooks';
import type { IProduct } from '@/types/Product.interface';
import axios from 'axios';
import { useCallback, useEffect, useState } from 'react';

export default function CartPage() {
  const items = useAppStore((state) => Object.values(state.cart.items));
  const [products, setProducts] = useState<IProduct[]>([]);

  const getProduct = async (id: number) => {
    const { data } = await axios.get<IProduct>(`${PREFIX}/products/${id}/`);
    return data;
  };
  const fetchProducts = useCallback(async () => {
    const res = await Promise.all(items.map((item) => getProduct(item.id)));
    setProducts(res);
  }, [items]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchProducts();
  }, [fetchProducts]);

  return (
    <ColumnPageLayout
      header={<Title>Корзина</Title>}
      maxWidth={520}
    >
      <CartList products={products} />
    </ColumnPageLayout>
  );
}
