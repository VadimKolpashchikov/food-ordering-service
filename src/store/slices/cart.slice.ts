import type { IProduct } from '@/types/Product.interface';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { loadState, saveState } from '../helpers/storage';

export type CartProduct = Pick<IProduct, 'id'> & { count: number };

export interface CartState {
  items: Record<CartProduct['id'], CartProduct>;
}

export interface CartStorageState {
  items: CartProduct[];
}

const CART_STATE_KEY = 'cartData';

const initialState: CartState = {
  items: loadState<CartStorageState>(CART_STATE_KEY)?.items ?? {},
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    add: (state, action: PayloadAction<CartProduct['id']>) => {
      const { items } = state;

      if (items[action.payload]) items[action.payload].count += 1;
      else items[action.payload] = { id: action.payload, count: 1 };

      const prevStorageState = loadState<CartStorageState>(CART_STATE_KEY);
      saveState(CART_STATE_KEY, { ...prevStorageState, items });
    },
    setItem: (state, action: PayloadAction<CartProduct>) => {
      state.items = {
        ...state.items,
        [action.payload.id]: action.payload,
      };
      const prevStorageState = loadState<CartStorageState>(CART_STATE_KEY);
      saveState(CART_STATE_KEY, { ...prevStorageState, items: state.items });
    },
    remove: (state, action: PayloadAction<CartProduct['id']>) => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { [action.payload]: deletedItem, ...remainingItems } = state.items;
      state.items = remainingItems;

      const prevStorageState = loadState<CartStorageState>(CART_STATE_KEY);
      saveState(CART_STATE_KEY, { ...prevStorageState, items: state.items });
    },
  },
});

export const cartActions = cartSlice.actions;
export default cartSlice.reducer;
