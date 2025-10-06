import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { loginUserApi, registerUser } from "../../apis/API";
import type { Users, LoginForm } from "../../interface/interface";

const storedUser = localStorage.getItem("user");

interface AuthState {
  user: Users | null;
  loading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  user: storedUser ? JSON.parse(storedUser) : null, 
  loading: false,
  error: null,
  isAuthenticated: !!storedUser, 
};

// ==================== LOGIN ====================
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (data: LoginForm, { rejectWithValue }) => {
    try {
      const response = await loginUserApi(data);

      localStorage.setItem("user", JSON.stringify(response));

      return response;
    } catch (err: unknown) {
      let message = "An error occurred";
      if (err instanceof Error) {
        message = err.message;
      }
      return rejectWithValue(message);
    }
  }
);

// ==================== REGISTER ====================
export const registerUserThunk = createAsyncThunk(
  "auth/registerUser",
  async (user: Users, { rejectWithValue }) => {
    try {
      const response = await registerUser(user);
      return response;
    } catch (err: unknown) {
      let message = "An error occurred";
      if (err instanceof Error) {
        message = err.message;
      }
      return rejectWithValue(message);
    }
  }
);

// ==================== SLICE ====================
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      localStorage.removeItem("user"); 
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(registerUserThunk.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(registerUserThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError, logout } = authSlice.actions;
export default authSlice.reducer;
