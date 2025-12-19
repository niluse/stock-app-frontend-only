import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: "",
  loading: false,
  error: false,
  token: "",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    fetchStart: (state) => {
      state.loading = true;
      state.error = false;
    },
    loginSuccess: (state, { payload }) => {
      state.loading = false;
      state.user = payload.username;
      state.token = "mock-token-" + Date.now();
      state.error = false;
    },
    logoutSuccess: (state) => {
      state.user = "";
      state.loading = false;
      state.token = "";
      state.error = false;
    },
    fetchFail: (state) => {
      state.loading = false;
      state.error = true;
    },
  },
});

export const { fetchStart, loginSuccess, logoutSuccess, fetchFail } =
  authSlice.actions;
export default authSlice.reducer;
