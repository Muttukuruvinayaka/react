import React, { useCallback, useState } from 'react'

const ButtonClickHandler = () => {
    const [count,setCount]=useState(0)
    const[text,setText]=useState('')
    const handleClick=useCallback(()=>{
        console.log("button clicked",count);
        setCount(count+1)
    },[count])
    const handleChange=useCallback((e)=>{
        setText(e.target.value)
    },[])
      
  return (
    <div>
       <p>{count}</p>
       <button onClick={handleClick}>+</button>
       <h4>{text}</h4>
       <input type="text"  onChange={handleChange}/>
    </div>
  )
}

export default ButtonClickHandler
