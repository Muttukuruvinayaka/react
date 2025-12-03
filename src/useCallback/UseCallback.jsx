import React, { useCallback, useState } from 'react'

const Child=React.memo(({onClick})=>{
    console.log("child rendered");
    return <button onClick={onClick}>increase</button>
})
const UseCallback = () => {
     const [count,setCount]=useState(0)
     const handleClick=useCallback(()=>{
         console.log("button clicked");
         
     },[])
  return (
    <>
    <div>
         <p>{count}</p>
         <button onClick={()=>setCount(count+1)}>+</button>
         <Child onClick={handleClick}/>
    </div>
    </>
  )
}

export default UseCallback
