import { beforeEach, describe, expect, it } from 'vitest'
import { configureStore } from '@reduxjs/toolkit'
import authReducer, { login, logout } from './authSlice'

describe('authSlice', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('initial state is signed out', () => {
    const store = configureStore({ reducer: { auth: authReducer } })
    expect(store.getState().auth.isAuthenticated).toBe(false)
    expect(localStorage.getItem('auth_persist_v1')).toBeNull()
  })

  it('logs in with correct credentials', async () => {
    const store = configureStore({ reducer: { auth: authReducer } })
    await store.dispatch(login({ username: 'demo', password: 'letmein' }))
    expect(store.getState().auth.isAuthenticated).toBe(true)
  })

  it('persists auth on successful login and restores on new store', async () => {
    const store1 = configureStore({ reducer: { auth: authReducer } })
    await store1.dispatch(login({ username: 'demo', password: 'letmein' }))

    const raw = localStorage.getItem('auth_persist_v1')
    expect(raw).toBeTruthy()
    expect(JSON.parse(raw as string)).toEqual({ isAuthenticated: true, username: 'demo' })

    const store2 = configureStore({ reducer: { auth: authReducer } })
    expect(store2.getState().auth.isAuthenticated).toBe(true)
    expect(store2.getState().auth.username).toBe('demo')
    expect(store2.getState().auth.status).toBe('idle')
    expect(store2.getState().auth.error).toBe(null)
  })

  it('rejects invalid credentials', async () => {
    const store = configureStore({ reducer: { auth: authReducer } })
    await store.dispatch(login({ username: 'x', password: 'y' }))
    expect(store.getState().auth.error).toBe('Invalid credentials')
  })

  it('does not persist auth on failed login', async () => {
    const store = configureStore({ reducer: { auth: authReducer } })
    await store.dispatch(login({ username: 'demo', password: 'wrong' }))
    expect(localStorage.getItem('auth_persist_v1')).toBeNull()
  })

  it('clears persisted auth on failed login', async () => {
    localStorage.setItem(
      'auth_persist_v1',
      JSON.stringify({ isAuthenticated: true, username: 'demo' })
    )
    const store = configureStore({ reducer: { auth: authReducer } })
    await store.dispatch(login({ username: 'demo', password: 'wrong' }))
    expect(localStorage.getItem('auth_persist_v1')).toBeNull()
  })

  it('logout resets state', async () => {
    const store = configureStore({ reducer: { auth: authReducer } })
    await store.dispatch(login({ username: 'demo', password: 'letmein' }))
    store.dispatch(logout())
    expect(store.getState().auth.isAuthenticated).toBe(false)
    expect(localStorage.getItem('auth_persist_v1')).toBeNull()
  })
})
