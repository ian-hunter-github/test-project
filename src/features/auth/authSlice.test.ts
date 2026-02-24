import { describe, expect, it } from 'vitest'
import { configureStore } from '@reduxjs/toolkit'
import authReducer, { login, logout } from './authSlice'

describe('authSlice', () => {
  it('initial state is signed out', () => {
    const store = configureStore({ reducer: { auth: authReducer } })
    expect(store.getState().auth.isAuthenticated).toBe(false)
  })

  it('logs in with correct credentials', async () => {
    const store = configureStore({ reducer: { auth: authReducer } })
    await store.dispatch(login({ username: 'demo', password: 'letmein' }))
    expect(store.getState().auth.isAuthenticated).toBe(true)
  })

  it('rejects invalid credentials', async () => {
    const store = configureStore({ reducer: { auth: authReducer } })
    await store.dispatch(login({ username: 'x', password: 'y' }))
    expect(store.getState().auth.error).toBe('Invalid credentials')
  })

  it('logout resets state', async () => {
    const store = configureStore({ reducer: { auth: authReducer } })
    await store.dispatch(login({ username: 'demo', password: 'letmein' }))
    store.dispatch(logout())
    expect(store.getState().auth.isAuthenticated).toBe(false)
  })
})
