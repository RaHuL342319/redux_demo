import { createSlice } from "@reduxjs/toolkit";

type cartItem = {
    id: string,
    name: string,
    price: number,
    totalPrice: number,
    quantity: number
}

type cartInitialState = {
    items: cartItem[],
    totalQuantity: number
}

const initialState: cartInitialState = {
  items: [],
  totalQuantity: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItemToCart(state, action) {
      const newItem = action.payload;

      // INcrease the totalQuantity to cart
      state.totalQuantity++;

      // Check for existing item in cartitems
      const existingItem = state.items.find((item) => item.id === newItem.id);
      // if item already exists in cartitems, then increase quantity and update totalPrice otherwise add to cartItems
      if (existingItem) {
        existingItem.quantity++;
        existingItem.totalPrice = existingItem.totalPrice + newItem.price;
      } else {
        state.items.push({
          id: newItem.id,
          name: newItem.title,
          price: newItem.price,
          totalPrice: newItem.price,
          quantity: 1,
        });
      }
    },
    removeItemFromCart(state, action) {
        const id = action.payload;

        // check for existing item in cartItems if it exist and quantity would be 1 then remove it otherwise decrese quantity and totalPrice
        const existingItem = state.items.find(item => item.id === id);

        // total
        if(!existingItem) return;

        if(existingItem.quantity === 1){
            state.items = state.items.filter(item => item.id !== id);
        }else{
            existingItem.quantity--;
            existingItem.totalPrice -= existingItem.price
        }
    },
  },
});

export const cartActions = cartSlice.actions;
export default cartSlice;
