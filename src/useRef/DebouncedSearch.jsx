import React, { useEffect, useRef, useState } from 'react'

const DebouncedSearch = ({onSearch,delay=500}) => {
     // immediate input shown to user (never reset by debouncing)
    const[input,setInput]=useState("")
    // debounced value that changes only after the delay
    const[debounced,setBounced]=useState("")
     // store timeout id here so it persists across renders
     const timeoutRef=useRef(null)
      // update debounced value after delay when input changes
      useEffect(()=>{
          // clear previous timer (if any)
        if(timeoutRef.current){
            clearTimeout(timeoutRef.current)
        }
         // set a new timer
        timeoutRef.current=setTimeout(()=>{
           setBounced(input)
           timeoutRef.current=null
        },delay)
        // cleanup if component unmounts or input changes before timeout
        return()=>{
            if(timeoutRef.current){
                clearTimeout(timeoutRef.current)
                timeoutRef.current=null
            }
        }
      },[input,delay])
      // call onSearch whenever debounced value changes
     useEffect(()=>{
         if(debounced!==""){
        onSearch?.(debounced)
      }else{
         // optional: call onSearch with empty string when cleared
        onSearch?.(debounced)
      }
     },[debounced,onSearch])
  return (
    <>
      <div> 
         <input type="text" value={input} onChange={(e)=>setInput(e.target.value)} />
         <p>debounced value:{debounced}</p>
      </div>
    </>
  )
}

export default DebouncedSearch
