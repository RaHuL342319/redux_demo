const redux = require("redux");

// Reducer function
const countReducer = (state = { counter: 0 }, action) => {
  if (action.type === "increment") {
    return {
      counter: state.counter + 1,
    };
  }

  if (action.type === "decrement") {
    return {
      counter: state.counter - 1,
    };
  }
  return state;
};

// Step 1. create a store
const store = redux.createStore(countReducer);

// Subscriber
const countSubscriber = () => {
  const latestState = store.getState(); // It will give latest state
  console.log(latestState);
};

store.subscribe(countSubscriber); // It excepts the subscriber function that will executed by redux

// Dispatching an action
store.dispatch({ type: "increment" });
store.dispatch({ type: "decrement" });
