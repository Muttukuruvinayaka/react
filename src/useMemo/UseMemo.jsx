import React, { useMemo, useState } from 'react'

const UseMemo = () => {
    const[count,setCount]=useState(0)
    const[text,setText]=useState("")
    const calculation = (num)=>{
       console.log("calculating...");
       for(let i=0;i<100000;i++){''}
       return num*2
    }
    const memoizedValue=useMemo(()=>calculation(count),[count])
  return (
    <div>
      <h1>{count}</h1>
       <button onClick={()=>{setCount(count+1)}}>+</button>
       <h2>{text}</h2>
      <input type="text" onChange={(e)=>setText(e.target.value)}/>
      <h3>{memoizedValue}</h3>
    </div>
  )
}

export default UseMemo
