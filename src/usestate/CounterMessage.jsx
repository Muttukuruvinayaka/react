import React, { useState } from 'react'

const CounterMessage = () => {
    const [count,setCount]=useState(0)
    const[msg,setMsg]=useState("hello")
    const message=()=>{
       setMsg("hello how are you")
    }
  return (
   <>
    <div>
        <h2>{count}</h2>
        <button onClick={()=>setCount(count+1)} style={{margin:"10px"}}>+</button>
        <button onClick={()=>setCount(count-1)} disabled={count===0}>-</button>

        <h2>{msg}</h2>
        <button onClick={()=>setMsg("update message")} style={{margin:"10px"}}>click </button>
        <button onClick={()=>setMsg("usestate hook")}>change</button>
        <button onClick={message}>cli</button>
    </div> 
   </>
  )
}

export default CounterMessage
