import classes from './Counter.module.css';
import { counterActions } from '../store/counterSlice';
import { useAppDispatch, useAppSelector } from '../store/hook';

const Counter = () => {
  const counter  = useAppSelector((state) => state.counter.counter);
  const showCounter = useAppSelector((state) => state.counter.showCounter);
  const dispatch = useAppDispatch();

  const toggleCounterHandler = () => {
    // dispatch({type:"toggleCounter"})
    dispatch(counterActions.toggleCounter())
  };

  const handleIncrement = () => {
    // dispatch({type: "increment"});
    dispatch(counterActions.increment())
  }

  const handleDecrement = () => {
    // dispatch({type: "decrement"});
    dispatch(counterActions.decrement())
  }

  const handleIncrementByAmount = () =>{
    // dispatch({type: "increment", payload: 5})
    dispatch(counterActions.increment(5))
  }

  return (
    <main className={classes.counter}>
      <h1>Redux Counter</h1>
      {showCounter && <div className={classes.value}>{counter}</div>}
      <div>
        <button onClick={handleDecrement}>Decrement</button>
        <button onClick={handleIncrementByAmount}>Increase by 5</button>
        <button onClick={handleIncrement}>Increment</button>
      </div>
      <button onClick={toggleCounterHandler}>Toggle Counter</button>
    </main>
  );
};

export default Counter;
