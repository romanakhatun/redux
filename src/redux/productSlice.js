import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [
    { id: 1, name: "iPhone", price: 999, quantity: 1 },
    { id: 2, name: "Samsung TV", price: 1200, quantity: 2 },
    { id: 3, name: "MacBook", price: 2000, quantity: 1 },
    { id: 4, name: "Headphone", price: 200, quantity: 3 },
    { id: 5, name: "Keyboard", price: 100, quantity: 4 },
    { id: 6, name: "Mouse", price: 50, quantity: 5 },
    { id: 7, name: "Monitor", price: 400, quantity: 2 },
    { id: 8, name: "Camera", price: 1500, quantity: 1 },
    { id: 9, name: "Speaker", price: 300, quantity: 2 },
    { id: 10, name: "Router", price: 150, quantity: 6 },
  ],
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    removeProduct: (state, action) => {
      const id = action.payload;
      state.list = state.list.filter((item) => item.id !== id);
    },

    increaseQty: (state, action) => {
      const item = state.list.find((p) => p.id === action.payload);
      if (item) item.quantity += 1;
    },

    decreaseQty: (state, action) => {
      const item = state.list.find((p) => p.id === action.payload);
      if (item && item.quantity > 0) item.quantity -= 1;
    },

    updateProduct: (state, action) => {
      const { id, name, price } = action.payload;

      state.list = state.list.map((item) =>
        item.id === id ? { ...item, name, price } : item,
      );
    },
  },
});

export const { removeProduct, increaseQty, decreaseQty, updateProduct } =
  productSlice.actions;

export default productSlice.reducer;
