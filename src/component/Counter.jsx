import React, { useState } from 'react';
import './Counter.css';

const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  const incrementByTen = () => {
    setCount(count + 10);
  };

  const decrementByTen = () => {
    setCount(count - 10);
  };

  return (
    <div className="counter-container">
      <div className="counter-header">
        <h1>Counter App</h1>
      </div>

      <div className="counter-display">
        <div className="count-value">{count}</div>
      </div>

      <div className="counter-buttons">
        <button className="btn btn-increment" onClick={increment}>
          +1
        </button>
        <button className="btn btn-decrement" onClick={decrement}>
          -1
        </button>
      </div>

      <div className="counter-buttons">
        <button className="btn btn-light" onClick={incrementByTen}>
          +10
        </button>
        <button className="btn btn-light" onClick={decrementByTen}>
          -10
        </button>
      </div>

      <div className="counter-reset">
        <button className="btn btn-reset" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  );
};

export default Counter;