import { Link as RouterLink } from 'react-router-dom'
import { Box, Link, Typography } from '@mui/material'

export default function HomePage() {
  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Home
      </Typography>
      <Typography paragraph>
        This is a demo app. Go to{' '}
        <Link component={RouterLink} to="/login">
          Login
        </Link>{' '}
        to access the protected dashboard.
      </Typography>
    </Box>
  )
}
