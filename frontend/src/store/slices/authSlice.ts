import type { PayloadAction } from '@reduxjs/toolkit';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

interface User {
  id: string;
  display_name: string;
  email: string;
  role: 'listener' | 'speaker' | 'admin';
}

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
  error: string | null;
}

// Default credentials and users
const DEMO_ACCOUNTS = {
  'demo_l': {
    id: '174ca548-a69d-4879-8558-7e424769b82d',
    display_name: 'Demo Listener',
    email: 'listener@demo.com',
    role: 'listener' as const,
  },
  'demo_s': {
    id: '889e554f-3d55-4a74-a7e8-bee1a75b2fc2',
    display_name: 'Demo Speaker',
    email: 'speaker@demo.com',
    role: 'speaker' as const,
  }
};

const DEFAULT_PASSWORD = 'demo123';

const initialState: AuthState = {
  isAuthenticated: localStorage.getItem('is_authenticated') === 'true',
  user: localStorage.getItem('demo_user_role') ? DEMO_ACCOUNTS[localStorage.getItem('demo_user_role') as keyof typeof DEMO_ACCOUNTS] : null,
  loading: false,
  error: null,
};

export const login = createAsyncThunk(
  'auth/login',
  async (
    { username, password }: { username: string; password: string },
    { rejectWithValue }
  ) => {
    // Simulate a small async delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    if (password === DEFAULT_PASSWORD && (username === 'demo_l' || username === 'demo_s')) {
      const user = DEMO_ACCOUNTS[username as keyof typeof DEMO_ACCOUNTS];
      localStorage.setItem('is_authenticated', 'true');
      localStorage.setItem('demo_user_role', username);
      return user;
    }

    return rejectWithValue('Invalid username or password (use demo_l or demo_s)');
  }
);

export const logout = createAsyncThunk('auth/logout', async () => {
  localStorage.removeItem('is_authenticated');
  localStorage.removeItem('demo_user_role');
  return null;
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    // kept for compatibility
    setAuthTokens: (_state, _action: PayloadAction<{ accessToken: string; refreshToken: string }>) => { },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isAuthenticated = true;
        state.user = action.payload;
        state.loading = false;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(logout.fulfilled, (state) => {
        state.isAuthenticated = false;
        state.user = null;
      });
  },
});

export const { clearError, setAuthTokens } = authSlice.actions;
export default authSlice.reducer;
