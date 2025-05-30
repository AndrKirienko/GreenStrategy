import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface RedirectState {
  redirectPath: string | null;
  product_id: string | null;
  type: string | null;
}

const initialState: RedirectState = {
  redirectPath: null,
  product_id: null,
  type: null,
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setProductsData: (
      state,
      action: PayloadAction<{
        path: string;
        product_id: string | null;
        type: string | null;
      }>,
    ) => {
      state.redirectPath = action.payload.path;
      state.product_id = action.payload.product_id;
      state.type = action.payload.type;
    },
    clearProductsData: (state) => {
      state.redirectPath = null;
      state.product_id = null;
      state.type = null;
    },
  },
});

export const { setProductsData, clearProductsData } = productsSlice.actions;
export default productsSlice.reducer;
