import { configureStore, createAction, createListenerMiddleware, type TypedStartListening } from '@reduxjs/toolkit';
import UserReducer from './slices/user.slice';
import { getProfile } from './slices/user.slice';

export const listenerMiddleware = createListenerMiddleware();
export const startAppListening = listenerMiddleware
  .startListening as TypedStartListening<RootState, AppDispatch>;
export const appInitialized = createAction('app/initialized');

startAppListening({
  predicate: (action, currentState, previousState) => {
    return !!currentState.user.jwt && (action.type === appInitialized.type
      || currentState.user.jwt !== previousState.user.jwt);
  },
  effect: async (_, listenerApi) => {
    listenerApi.dispatch(getProfile());
  },
});

const store = configureStore({
  reducer: {
    user: UserReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware()
    .concat(listenerMiddleware.middleware),
});

store.dispatch(appInitialized());

export type AppStore = typeof store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
