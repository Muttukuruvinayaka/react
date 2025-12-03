import React, { useEffect, useState } from 'react'

const Dependency = () => {
    const[value,setValue]=useState(0)
    useEffect(()=>{
        console.log("value changed",value)
    },[value])
  return (
   <>
    <h2>{value}</h2>
    <button onClick={()=>setValue(value+1)}>+</button>
    <button onClick={()=>setValue(value-1)}>-</button>
   </>
  )
}

export default Dependency
