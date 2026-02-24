import type { PayloadAction } from "@reduxjs/toolkit";

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export type AuthState = {
  isAuthenticated: boolean
  username: string | null
  status: 'idle' | 'loading'
  error: string | null
}

const initialState: AuthState = {
  isAuthenticated: false,
  username: null,
  status: 'idle',
  error: null
}

export const login = createAsyncThunk<
  { username: string },
  { username: string; password: string },
  { rejectValue: string }
>('auth/login', async ({ username, password }, { rejectWithValue }) => {
  if (username === 'demo' && password === 'letmein') return { username }
  return rejectWithValue('Invalid credentials')
})

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.isAuthenticated = false
      state.username = null
      state.status = 'idle'
      state.error = null
    },
    clearError(state) {
      state.error = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(login.fulfilled, (state, action: PayloadAction<{ username: string }>) => {
        state.status = 'idle'
        state.isAuthenticated = true
        state.username = action.payload.username
        state.error = null
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'idle'
        state.isAuthenticated = false
        state.username = null
        state.error = (action.payload as string) ?? 'Login failed'
      })
  }
})

export const { logout, clearError } = authSlice.actions
export default authSlice.reducer
