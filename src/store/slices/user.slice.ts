import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { loadState, saveState } from '../helpers/storage';
import axios from 'axios';
import type LoginResponse from '@/types/LoginResponse.interface';
import { PREFIX } from '@/const/API';

export interface UserState {
  jwt: string | null;
  loginError: null | Error;
  loginLoading: boolean;
}

export interface UserStorageState {
  jwt: string | null;
}

const USER_STATE_KEY = 'userData';

const initialState: UserState = {
  jwt: loadState<UserStorageState>(USER_STATE_KEY)?.jwt ?? null,
  loginError: null,
  loginLoading: false,
};

export const login = createAsyncThunk('user/login',
  async (params: { email: string;
    password: string; }) => {
    const { data } = await axios.post<LoginResponse>(`${PREFIX}/auth/login`, params);

    return data;
  },
);

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    logout: (state) => {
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
  extraReducers: (builder) => {
    builder.addCase(login.fulfilled, (state, action: PayloadAction<LoginResponse>) => {
      state.loginLoading = false;
      state.jwt = action.payload.access_token;

      const userData = loadState<UserStorageState>(USER_STATE_KEY);
      saveState(USER_STATE_KEY, {
        ...userData,
        jwt: action.payload,
      });
    });

    builder.addCase(login.rejected, (state, error) => {
      state.loginLoading = false;
      console.log(error);

      state.loginError = new Error(error.error.message, { cause: error });
    });

    builder.addCase(login.pending, (state) => {
      state.loginLoading = true;
      state.loginError = null;
    });
  },
});

export const userActions = userSlice.actions;
export default userSlice.reducer;
