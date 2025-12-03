import React from 'react'

const CounterMemo = React.memo(({ label, value, onIncrement }) => {
    console.log(`${label} rendered`);
  return (
    <div>
      <h3>{label}</h3>
      <p>Value: {value}</p>
      <button onClick={onIncrement}>Increment {label}</button>
    </div>
  );
})
export default CounterMemo
