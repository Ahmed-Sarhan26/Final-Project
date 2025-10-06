import { createSlice } from "@reduxjs/toolkit";
import { loadCartFromLocalStorage } from "../localStorage";

let cartSlice = createSlice({
  name: "cart",
  initialState: loadCartFromLocalStorage(),
  reducers: {
    addToCart: (state, action) => {
      let existing = state.find((p) => p.id === action.payload.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.push({ ...action.payload, quantity: 1 });
      }
    },
    removeFromCart: (state, action) => {
      return state.filter((p) => p.id !== action.payload.id);
    },
    increaseQuantity: (state, action) => {
      let item = state.find((p) => p.id === action.payload.id);
      if (item) item.quantity += 1;
    },
    decreaseQuantity: (state, action) => {
      let item = state.find((p) => p.id === action.payload.id);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },
    ClearCart: () => {
      return [];
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  ClearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
