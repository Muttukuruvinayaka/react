import React, { useEffect, useRef,useState} from 'react'

const usePrevious=(value)=>{
    const prevValue=useRef();  //  useRef stores the previous value

    useEffect(()=>{
        prevValue.current=value
    },[value])
    return prevValue.current
}

const UsePrevious = () => {
  const [count, setCount] = useState(0);
  const prevCount = usePrevious(count);

  return (
    <div>
       <h2>Current Count: {count}</h2>
      <h3>Previous Count: {prevCount}</h3>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
    </div>
  )
}

export default UsePrevious
