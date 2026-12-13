import Title from '@/components/UI/Title/Title';
import ColumnPageLayout from '@/router/components/layouts/ColumnPageLayout/ColumnPageLayout';
import { useAppStore } from '@/store/hooks';

export default function CartPage() {
  const items = useAppStore((state) => Object.values(state.cart.items));

  return (
    <ColumnPageLayout
      header={<Title>Корзина</Title>}
    >
      <>Cart Page</>
      {items.map((item) => (<p>{JSON.stringify(item)}</p>))}
    </ColumnPageLayout>
  );
}
