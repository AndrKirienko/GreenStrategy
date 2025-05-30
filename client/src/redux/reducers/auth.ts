import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IAuth } from "../../interfaces/interfaces.ts";

const initialState: IAuth = {
  abilities: [],
  token: "",
  is_first_login: true,
  id: 0,
  language_id: 1,
  role_id: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setSignIn: (state, action: PayloadAction<string>) => {
      const token = action.payload;
      localStorage.setItem(import.meta.env.VITE_APP_AUTH_HEADER, token);
      state.token = token;
    },
    setSignOut: (state) => {
      localStorage.removeItem(import.meta.env.VITE_APP_AUTH_HEADER);
      state.token = null;
    },
  },
});

export const { setSignIn, setSignOut } = authSlice.actions;

export default authSlice.reducer;
