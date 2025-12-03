import React, { useEffect } from 'react'

const KeydownListner = () => {
    useEffect(()=>{
        const handleKeydown=(event)=>{
            console.log("key pressed",event.key);
        }
        window.addEventListener("keydown",handleKeydown)
        // return()=>{
        // window.removeEventListener("keydown",handleKeydown)
        // }
    },[])
  return (
    <div>
        <h2>Keydown Event Listener</h2>
         <input type="text" name="" id=""  />
    </div>
  )
}

export default KeydownListner
