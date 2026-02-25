import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material'
import { Link as RouterLink, Route, Routes } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { logout } from '../features/auth/authSlice'
import HomePage from '../pages/HomePage'
import LoginPage from '../pages/LoginPage'
import DashboardPage from '../pages/DashboardPage'
import NotFoundPage from '../pages/NotFoundPage'
import { ProtectedRoute } from './ProtectedRoute'

export default function AppShell() {
  const dispatch = useAppDispatch()
  const auth = useAppSelector((s) => s.auth)
  const authText = auth.isAuthenticated ? `Signed in as ${auth.username}` : 'Signed out'

  return (
    <Box sx={{ minHeight: '100vh' }}>
      <AppBar position="static" component="header">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Demo App (Cycle Test)
          </Typography>

          <Typography aria-label="auth-state" sx={{ mr: 2 }}>
            {authText}
          </Typography>

          {!auth.isAuthenticated ? (
            <Button component={RouterLink} to="/login" color="inherit">
              Login
            </Button>
          ) : (
            <Button onClick={() => dispatch(logout())} color="inherit">
              Logout
            </Button>
          )}
        </Toolbar>
      </AppBar>

      <Container sx={{ py: 3 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Container>
    </Box>
  )
}
