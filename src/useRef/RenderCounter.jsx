import React, { useEffect, useRef, useState } from 'react'

const RenderCounter = () => {
    const[count,setCount]=useState(0)
    const counter=useRef(0)
    useEffect(()=>{
        counter.current+=1
    })
  return (
    <div>
      <h1>count:{count}</h1>
      <p>component render count:{counter.current}</p>
      <button onClick={()=>setCount(count+1)}>click</button>
    </div>
  )
}

export default RenderCounter
