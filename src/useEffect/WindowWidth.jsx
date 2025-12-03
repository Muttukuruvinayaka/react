import React, { useEffect, useState } from 'react'

const WindowWidth = () => {
    const[width,setWidth]=useState(window.innerWidth)
    useEffect(()=>{
       const handleResize=()=>{
         setWidth(window.innerWidth)
       }
         // Attach the event listener
       window.addEventListener("resize",handleResize)
         // Cleanup: remove the event listener when component unmounts
      //  return()=>{
      //   window.removeEventListener("resize",handleResize) // memory leaks prevented
      //  }
    },[])
  return (
    <div>
      <p>current width:{width}px</p>
    </div>
  )
}

export default WindowWidth
