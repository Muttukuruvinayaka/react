import React, { useEffect, useState } from 'react'

const FormLocalstorage = () => {
    const[input,setInput]=useState("")

    useEffect(()=>{
       const savedValue=localStorage.getItem("formInput")
       if(savedValue){
        setInput(savedValue)
       }
    },[])

    useEffect(()=>{
        localStorage.setItem("formInput",input)
    },[input])
  return (
    <div>
      <form >
        <input type="text"value={input} onChange={(e)=>setInput(e.target.value)}/>
      </form>
    </div>
  )
}

export default FormLocalstorage
