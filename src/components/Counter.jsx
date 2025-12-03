import React, { useState } from "react";

const Counter = ({ countNumber }) => {
  const [count, setCount] = useState(0);
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const [count1,setCount2]=useState(0)
  const increment1=()=>{
    setCount2(count1+1)
  }
  const decrement1=()=>{
    setCount2(count1-1)
  }

  return (
    <div style={{ margin: "20px" }}>
      <h1 style={{ fontSize: "20px" }}>{count}</h1>
      <button onClick={increment} style={{ margin: "10px" }}>
        +
      </button>
      {count > 0 && <button onClick={decrement} >-</button>}
      <p>{countNumber}</p>
      
      <h2>{count1}</h2>
      <button onClick={increment1}>+</button>
      <button onClick={decrement1} disabled={count1===0}>-</button>
    </div>
  );
};

export default Counter;
