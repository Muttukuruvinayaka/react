import React, { useRef } from 'react'

const CountRef = () => {
    const count=useRef(0)
    const counting=()=>{
        count.current+=1
        console.log("clicked",count.current);
    }
  return (
    <div>
      <button onClick={counting}>clickme</button>
    </div>
  )
}

export default CountRef
