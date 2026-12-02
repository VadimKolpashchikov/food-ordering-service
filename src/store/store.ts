import { configureStore } from '@reduxjs/toolkit';
import UserReducer from './slices/user.slice';
import { useDispatch, useSelector } from 'react-redux';

const store = configureStore({
  reducer: {
    user: UserReducer,
  },
});

export type AppStore = typeof store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppStore = useSelector.withTypes<RootState>();
export default store;
