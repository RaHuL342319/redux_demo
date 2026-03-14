import { configureStore, createSlice, type PayloadAction } from "@reduxjs/toolkit";

type CounterState = {
  counter: number;
  showCounter: boolean;
};

const initialState: CounterState = {
  counter: 0,
  showCounter: true
};

const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment(state, action: PayloadAction<number | undefined>) {
      state.counter += action.payload ?? 1;
    },
    decrement(state, action: PayloadAction<number | undefined>) {
      state.counter -= action.payload ?? 1;
    },
    toggleCounter(state) {
      state.showCounter = !state.showCounter;
    }
  }
});

const store = configureStore({
  reducer: counterSlice.reducer
});

export const counterActions = counterSlice.actions;
export default store;