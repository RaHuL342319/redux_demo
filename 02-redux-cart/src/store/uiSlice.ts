import { createSlice } from "@reduxjs/toolkit";

type UiInitialState = {
  cartIsVisible: boolean;
  notification: null | { status: string; title: string; message: string };
};

const initialState: UiInitialState = {
  cartIsVisible: false,
  notification: null,
};
const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggle(state) {
      state.cartIsVisible = !state.cartIsVisible;
    },
    showNotification(state, action) {
      state.notification = {
        status: action.payload.status,
        title: action.payload.title,
        message: action.payload.message,
      };
    },
  },
});
export const uiActions = uiSlice.actions;
export default uiSlice;
