import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type CounterState = {
  counter: number;
  showCounter: boolean;
};

const initialCounterState: CounterState = {
  counter: 0,
  showCounter: true
};

const counterSlice = createSlice({
  name: "counter",
  initialState: initialCounterState,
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


export const counterActions = counterSlice.actions;
export default counterSlice;