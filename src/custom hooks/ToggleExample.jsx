import React, { useCallback, useState } from 'react'

const useToggle=(intialValue=false)=>{
    const[value,setValue]=useState(intialValue)

    const toggle=useCallback(()=>{
        setValue((prev)=>!prev)
    },[])
    return [value,toggle]
}
const ToggleExample = () => {
     const [isVisible, toggleVisible] = useToggle(false);
  return (
    <div>
      <h2>useToggle Example</h2>
      <button onClick={toggleVisible}>
        {isVisible ? "Hide" : "Show"} Message
      </button>
      {isVisible && <p> Hello, I’m visible now!</p>}
    </div>
  )
}

export default ToggleExample
