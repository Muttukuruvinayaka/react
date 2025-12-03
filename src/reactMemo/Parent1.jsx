import React, { useState, useMemo } from "react";
import Child1 from "./Child1";

const Parent1 = () => {
  const [count, setCount] = useState(0);
  const user = useMemo(() => ({ name: "Naveen", age: 25 }), []);
  return (
    <div style={{ padding: 20 }}>
      <h2>Parent Component</h2>

      <button onClick={() => setCount((c) => c + 1)}>count</button>
      <span> Count: {count}</span>

      {/* Object prop recreated on every render */}
      <Child1 user={user} />
    </div>
  );
};
export default Parent1;
