import React, { useEffect, useState } from 'react'

const UseEffect = () => {
 const[count,setCount]=useState(0)
 const increment=()=>{
    setCount(count+1)
  }
  useEffect(()=>{
    console.log("component mounted")
  })
 useEffect(()=>{
  // title update
   document.title=`count ${count}`
   console.log("runs after every render")
 },[count])
  return (
    <>
     <div>
          <h1>{count}</h1>
          <button onClick={increment}>+</button>
          <button onClick={()=>setCount(count-1)} disabled={count===0}>-</button>
     </div>
    </>
  )
}

export default UseEffect
