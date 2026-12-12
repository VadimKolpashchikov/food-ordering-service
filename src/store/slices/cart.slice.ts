import type { IProduct } from '@/types/Product.interface';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type CartProduct = Pick<IProduct, 'id'> & { count: number };

export interface CartState {
  items: Record<CartProduct['id'], CartProduct>;
}

const initialState: CartState = {
  items: {},
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    add: (state, action: PayloadAction<CartProduct['id']>) => {
      if (state.items[action.payload]) {
        state.items[action.payload].count += 1;
      }
      else {
        state.items[action.payload] = {
          id: action.payload,
          count: 1,
        };
      }
    },
  },
});

export const cartActions = cartSlice.actions;
export default cartSlice.reducer;
