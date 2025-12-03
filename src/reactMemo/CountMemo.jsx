import React, { useState } from "react";
import CounterMemo from "./CounterMemo";

const CountMemo = () => {
  const [countA, setCountA] = useState(0);
  const [countB, setCountB] = useState(0);

  return (
    <div style={{ padding: 20 }}>
      <h2>Two Counters App</h2>

      <CounterMemo
        label="Counter A"
        value={countA}
        onIncrement={() => setCountA((c) => c + 1)}
      />

      <CounterMemo
        label="Counter B"
        value={countB}
        onIncrement={() => setCountB((c) => c + 1)}
      />
    </div>
  );
};

export default CountMemo;
