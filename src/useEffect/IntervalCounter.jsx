import React, { useEffect, useState } from 'react'

const IntervalCounter = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);

    // cleanup must be a function
    return () => {
      clearInterval(intervalId);
    };
  }, []); 

  return (
    <div>
      <h2>Interval Counter</h2>
      <h3>{count}</h3>
    </div>
  );
};

export default IntervalCounter;
