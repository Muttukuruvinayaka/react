import React, { useEffect, useRef, useState } from 'react'

const CounterPrevious = () => {
    const [count,setCount]=useState(0)
    const previous=useRef(null)
    useEffect(()=>{
        previous.current=count
    },[count])
  return (
   <>
    <h1>{count}</h1>
    <h2>{previous.current}</h2>
    <button onClick={()=>setCount(count+1)}>store</button>
   </>
  )
}

export default CounterPrevious
