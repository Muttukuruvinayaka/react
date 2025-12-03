import React, { useState } from "react";
import MemoizedChild from "./MemoizedChild";

const MemoizedParent = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("vinay");
  const [age, setAge] = useState(27);
  return (
    <>
      <div>
        <h1>{count}</h1>
        <button onClick={() => setCount(count + 1)}>+</button>
        <h2>{name}</h2>
        <button
          onClick={() =>
            setName((n) => (n === "vinay" ? "hello vinay" : "how are you"))
          }>
          toggle
        </button>
        <h3>{age}</h3>
        <button onClick={() => setAge((a) => a + 1)}>increase age</button>

        <MemoizedChild name={name} age={age} />
      </div>
    </>
  );
};

export default MemoizedParent;
