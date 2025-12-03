
import React, { useState } from 'react'

const ArrayUpdate = () => {
    const [numbers,setNumbers]=useState([1,2,3,4,5])
    const incrementIndex=(index)=>{
        setNumbers(numbers.map((num,i)=>(i===index?num+1:num)))
    }
  return (
    <div>
       <ul>
        {numbers.map((num,index)=>(<li key={index}>
            {num}{""}
            <button onClick={()=>incrementIndex(index)}>increment</button>
        </li>))}
       </ul>
    </div>
  )
}

export default ArrayUpdate
