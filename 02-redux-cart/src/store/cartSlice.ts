import { createSlice } from "@reduxjs/toolkit";
import { uiActions } from "./uiSlice";
import type { AppDispatch } from ".";

type cartItem = {
  id: string;
  name: string;
  price: number;
  totalPrice: number;
  quantity: number;
};

type cartInitialState = {
  items: cartItem[];
  totalQuantity: number;
  changed?: boolean
};

const initialState: cartInitialState = {
  items: [],
  totalQuantity: 0,
  changed: false
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItemToCart(state, action) {
      const newItem = action.payload;

      // INcrease the totalQuantity to cart
      state.totalQuantity++;
      state.changed = true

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
      const existingItem = state.items.find((item) => item.id === id);
      
      state.totalQuantity--;
      state.changed = true

      if (!existingItem) return;

      if (existingItem.quantity === 1) {
        state.items = state.items.filter((item) => item.id !== id);
      } else {
        existingItem.quantity--;
        existingItem.totalPrice -= existingItem.price;
      }
    },

    replaceCart(state, action){
        state.items = action.payload.items;
        state.totalQuantity = action.payload.totalQuantity;
    }
  },
});


// Action Creators
export const sendCartData = (cart: cartInitialState) => {
  return async (dispatch: AppDispatch) => {
    // Dispatching ShowNotification action
    dispatch(
      uiActions.showNotification({
        status: "pending",
        title: "Sending..",
        message: "Sending Cart Data!.",
      }),
    );

    const sendCartDataApi = async () => {
      const res = await fetch("https://avaran-e5274-default-rtdb.firebaseio.com/cart.json", {
        method: "PUT",
        body: JSON.stringify({
            items: cart.items,
            totalQuantity: cart.totalQuantity
        }),
      });
      if (!res.ok) {
        throw new Error("Sending Cart data Failed");
      }
    };

    try {
      await sendCartDataApi();

      dispatch(
        uiActions.showNotification({
          status: "success",
          title: "Success!",
          message: "Sent Cart Data SuccessFully!.",
        }),
      );
    } catch (error) {
      dispatch(
        uiActions.showNotification({
          status: "error",
          title: "Error!",
          message: error,
        }),
      );
    }
  };
};

export const fetchCartData = () => {
    return async(dispatch: AppDispatch) => {
        const fetchData = async () => {
            const res = await fetch("https://avaran-e5274-default-rtdb.firebaseio.com/cart.json");

            if(!res.ok){
                throw new Error ("Error during fetching Cart Data!!!")
            }
            const data = await res.json();

        return data;
        }

       try {
      const cartData = await fetchData();
      dispatch(
        cartActions.replaceCart({
          items: cartData.items || [],
          totalQuantity: cartData.totalQuantity,
        })
      );
    } catch (error) {
      dispatch(
        uiActions.showNotification({
          status: 'error',
          title: 'Error!',
          message: 'Fetching cart data failed!',
        })
      );
    }
    }
}



export const cartActions = cartSlice.actions;
export default cartSlice;
