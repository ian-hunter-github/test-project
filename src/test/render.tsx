import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material'
import { MemoryRouter } from 'react-router-dom'
import { render } from '@testing-library/react'
import authReducer from '../features/auth/authSlice'
import AppShell from '../components/AppShell'

export function renderApp(initialPath: string) {
  const store = configureStore({ reducer: { auth: authReducer } })
  const theme = createTheme()

  return render(
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <MemoryRouter initialEntries={[initialPath]}>
          <AppShell />
        </MemoryRouter>
      </ThemeProvider>
    </Provider>
  )
}
