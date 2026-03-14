
import { createStore } from "redux";

export type Action = {
  type: string;
  payload?: number;
};

export type State = {
    counter: number,
    showCounter: boolean
}

const initialState = {counter: 0, showCounter: true};

const counterReducer = (state: State = initialState, action: Action) => {
    if(action.type === "increment"){
        return {
            counter: state.counter + (action.payload ? action.payload : 1),
            showCounter : state.showCounter
        }
    }

    if(action.type === "decrement"){
        return {
            counter: state.counter - 1,
            showCounter : state.showCounter
        }
    }

    if(action.type === "toggleCounter"){
        return {
            counter: state.counter,
            showCounter : !state.showCounter
        }
    }

    return state;
}

const store = createStore(counterReducer)


export default store;