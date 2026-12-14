import { useState } from "react";

function Counter(){

  const [count, setCount] = useState(0);

  const increment = () =>{
    setCount(count + 1)
  }

  const decrement = () =>{
    setCount(count - 1)
  }

  const reset = () =>{
    setCount(0)
  }

  return(
    <>
      <div className="count-container">
      <p className="count-display">{count}</p>
      <button className="counter-button1" onClick={decrement}>Decrement</button>
      <button className="counter-button2" onClick={reset}>Reset</button>
      <button className="counter-button3" onClick={increment}>Increment</button>
    </div>
    <p>&copy; {Date().getFullYear()}</p>
    </>
    
  );
  
  
};

export default Counter

