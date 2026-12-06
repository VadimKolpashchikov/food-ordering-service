import { createSlice } from '@reduxjs/toolkit';
import { loadState, saveState } from '../helpers/storage';
import axios, { AxiosError } from 'axios';
import { PREFIX } from '@/const/API';
import type IUserProfile from '@/types/User.interface';
import type { IUserLoginResponse } from '@/types/User.interface';
import { createAppAsyncThunk } from '../hooks';
import { isFulfilledAction, isPendingAction, isRejectedAction } from '../helpers/actions';

export interface UserState {
  error: null | Error;
  loading: boolean;
  jwt: string | null;
  profile: IUserProfile | null;
}

export interface UserStorageState {
  jwt: string | null;
}

const USER_STATE_KEY = 'userData';

const initialState: UserState = {
  jwt: loadState<UserStorageState>(USER_STATE_KEY)?.jwt ?? null,
  error: null,
  loading: false,
  profile: null,
};

export const login = createAppAsyncThunk('user/login',
  async (params: { email: string; password: string }) => {
    try {
      const { data } = await axios.post<IUserLoginResponse>(`${PREFIX}/auth/login`, params);
      return data;
    }
    catch (e) {
      if (e instanceof AxiosError) {
        throw new Error(e.response?.data.message ?? e, { cause: e });
      }
    }
  },
);

export const register = createAppAsyncThunk('user/register',
  async (params: { email: string; password: string; name: string }) => {
    try {
      const { data } = await axios.post<IUserLoginResponse>(`${PREFIX}/auth/register`, params);
      return data;
    }
    catch (e) {
      if (e instanceof AxiosError) {
        throw new Error(e.response?.data.message ?? e, { cause: e });
      }
    }
  });

export const getProfile = createAppAsyncThunk('user/getProfile', async (_, thunkAPI) => {
  try {
    const { jwt } = thunkAPI.getState().user;
    const { data } = await axios.get<IUserProfile>(`${PREFIX}/user/profile`, {
      headers: {
        Authorization: `Bearer ${jwt}`,
      },
    });
    return data;
  }
  catch (e) {
    if (e instanceof AxiosError) {
      throw new Error(e.response?.data.message ?? e, { cause: e });
    }
  }
});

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
    resetError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.fulfilled, (state, action) => {
        const jwt = action.payload?.access_token ?? null;
        state.jwt = jwt;

        const userData = loadState<UserStorageState>(USER_STATE_KEY);
        saveState(USER_STATE_KEY, { ...userData, jwt });
      });

    builder
      .addCase(register.fulfilled, (state, action) => {
        const jwt = action.payload?.access_token ?? null;
        state.jwt = jwt;

        const userData = loadState<UserStorageState>(USER_STATE_KEY);
        saveState(USER_STATE_KEY, { ...userData, jwt });
      });

    builder.addCase(getProfile.fulfilled, (state, action) => {
      state.profile = action.payload ?? null;
    });

    builder
      .addMatcher(isRejectedAction, (state, errorAction) => {
        state.loading = false;
        const { name, message } = errorAction.error;
        state.error = new Error(`${name}: ${message}`, { cause: errorAction });
      },
      )
      .addMatcher(isPendingAction, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(isFulfilledAction, (state) => {
        state.loading = false;
      });
  },
});

export const userActions = userSlice.actions;
export default userSlice.reducer;
