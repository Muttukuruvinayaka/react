import React,{useRef,useEffect,useState}from 'react'

const useInterval=(callback,delay)=>{
      const savedCallback = useRef();

  //  Remember the latest callback
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

   //  Set up the interval
  useEffect(() => {
    if (delay === null) return; // Pause if delay is null

    const tick = () => {
      savedCallback.current();
    };
    const id = setInterval(tick, delay);

    //  Clear interval on cleanup
    return () => clearInterval(id);
  }, [delay]);
}
const CounterExample = () => {
      const [count, setCount] = useState(0);

  //  Increment count every 1 second
  useInterval(() => {
    setCount((prev) => prev + 1);
  }, 1000);
  return (
    <div>
       <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2> Counter: {count}</h2>
    </div>
    </div>
  )
}

export default CounterExample
