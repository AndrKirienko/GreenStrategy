import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IAuth } from "../../interfaces/interfaces.ts";

const initialState: IAuth = {
  id: undefined,
  abilities: [],
  is_first_login: true,
  token: "",
  language_id: 1,
  role_id: null,
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<IAuth>) => {
      const { id, abilities, is_first_login, role_id } = action.payload;
      localStorage.setItem("user", JSON.stringify(action.payload));
      state.id = localStorage.getItem("user") ? id : undefined;
      state.abilities = abilities;
      state.is_first_login = is_first_login;
      state.role_id = role_id;
    },
  },
});

export const { setUser } = userSlice.actions;

export default userSlice.reducer;
