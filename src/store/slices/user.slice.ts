import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface UserState {
  jwt: string | null;
}

const initialState: UserState = {
  jwt: localStorage.getItem('jwt'),
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    addJwt: (state, action: PayloadAction<string>) => {
      state.jwt = action.payload;
      localStorage.setItem('jwt', action.payload);
    },
    removeJwt: (state) => {
      state.jwt = null;
      localStorage.removeItem('jwt');
    },
  },
});

export const userActions = userSlice.actions;
export default userSlice.reducer;
