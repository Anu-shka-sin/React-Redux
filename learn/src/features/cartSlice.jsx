import { createSlice } from '@reduxjs/toolkit';
import productData from "../../ProductData";

const initialState = {
  cart: [],
  items: productData,
  totalQuantity: 0,
  totalAmount: 0,
};

const cartSlice = createSlice({
  name: 'AllCart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const find = state.cart.findIndex((item) => item.id === action.payload.id);
      if (find >= 0) {
        state.cart[find].quantity += 1;
      } else {
        state.cart.push({ ...action.payload, quantity: 1 });
      }
      state.totalQuantity += 1;
      state.totalAmount += action.payload.price;
    },
    removeFromCart: (state, action) => {
      const find = state.cart.findIndex((item) => item.id === action.payload.id);
      if (find >= 0) {
        state.totalQuantity -= state.cart[find].quantity;
        state.totalAmount -= state.cart[find].quantity * state.cart[find].price;
        state.cart.splice(find, 1);
      }
    },
    increaseQuantity: (state, action) => {
      const find = state.cart.findIndex((item) => item.id === action.payload.id);
      if (find >= 0) {
        state.cart[find].quantity += 1;
        state.totalQuantity += 1;
        state.totalAmount += state.cart[find].price;
      }
    },
    decreaseQuantity: (state, action) => {
      const find = state.cart.findIndex((item) => item.id === action.payload.id);
      if (find >= 0 && state.cart[find].quantity > 1) {
        state.cart[find].quantity -= 1;
        state.totalQuantity -= 1;
        state.totalAmount -= state.cart[find].price;
      }
    },
  }
});

export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity } = cartSlice.actions;
export default cartSlice.reducer;