import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { clearError, login } from "../features/auth/authSlice";

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const auth = useAppSelector((s) => s.auth);
  const navigate = useNavigate();
  const location = useLocation() as any;
  const from = location.state?.from ?? "/dashboard";

  const [username, setUsername] = useState("demo");
  const [password, setPassword] = useState("");

  const handleSubmit = async () => {
    dispatch(clearError());
    try {
      await dispatch(login({ username, password })).unwrap();
      navigate(from, { replace: true });
    } catch {}
  };

  return (
    <Dialog open disableEscapeKeyDown>
      <DialogTitle>Sign in</DialogTitle>
      <DialogContent>
        <Box sx={{ display: "grid", gap: 2, minWidth: 320, pt: 1 }}>
          {auth.error && <Alert severity="error">{auth.error}</Alert>}
          <TextField
            label="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            inputProps={{ "aria-label": "username" }}
          />
          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            inputProps={{ "aria-label": "password" }}
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleSubmit} variant="contained">
          Sign in
        </Button>
      </DialogActions>
    </Dialog>
  );
}
