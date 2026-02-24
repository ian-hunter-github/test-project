import type { PayloadAction } from "@reduxjs/toolkit";

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = 'auth_persist_v1'

type PersistedAuth = {
  isAuthenticated: boolean
  username: string | null
}

function loadPersistedAuth(): PersistedAuth | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as PersistedAuth
    if (typeof parsed !== 'object' || parsed === null) return null
    if (typeof parsed.isAuthenticated !== 'boolean') return null
    if (!(parsed.username === null || typeof parsed.username === 'string')) return null
    return parsed
  } catch {
    return null
  }
}

function persistAuth(state: AuthState) {
  const payload: PersistedAuth = {
    isAuthenticated: state.isAuthenticated,
    username: state.username
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  } catch {
    // ignore
  }
}

function clearPersistedAuth() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // ignore
  }
}

export type AuthState = {
  isAuthenticated: boolean
  username: string | null
  status: 'idle' | 'loading'
  error: string | null
}

function getInitialState(): AuthState {
  const persisted = loadPersistedAuth()

  return persisted
    ? {
        isAuthenticated: persisted.isAuthenticated,
        username: persisted.username,
        status: 'idle',
        error: null
      }
    : {
        isAuthenticated: false,
        username: null,
        status: 'idle',
        error: null
      }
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
  initialState: getInitialState,
  reducers: {
    logout(state) {
      state.isAuthenticated = false
      state.username = null
      state.status = 'idle'
      state.error = null
      clearPersistedAuth()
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
        persistAuth(state)
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'idle'
        state.isAuthenticated = false
        state.username = null
        state.error = (action.payload as string) ?? 'Login failed'
        clearPersistedAuth()
      })
  }
})

export const { logout, clearError } = authSlice.actions
export default authSlice.reducer
