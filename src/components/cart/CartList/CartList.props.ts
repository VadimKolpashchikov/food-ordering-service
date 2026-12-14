import type { IProduct } from '@/types/Product.interface';
import type { ComponentProps } from 'react';

export interface CartListProps extends ComponentProps<'div'> {
  products: IProduct[];
}
