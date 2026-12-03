import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { loadState, saveState } from '../helpers/storage';

export interface UserState {
  jwt: string | null;
}

export interface UserStorageState {
  jwt: string | null;
}

const USER_STATE_KEY = 'userData';

const initialState: UserState = {
  jwt: loadState<UserStorageState>(USER_STATE_KEY)?.jwt ?? null,
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    addJwt: (state, action: PayloadAction<string>) => {
      state.jwt = action.payload;

      const userData = loadState<UserStorageState>(USER_STATE_KEY);
      saveState(USER_STATE_KEY, {
        ...userData,
        jwt: action.payload,
      });
    },
    removeJwt: (state) => {
      state.jwt = null;
      const userData = loadState<UserStorageState>(USER_STATE_KEY);

      if (userData) {
        saveState(USER_STATE_KEY, {
          ...userData,
          jwt: null,
        });
      }
    },
  },
});

export const userActions = userSlice.actions;
export default userSlice.reducer;
