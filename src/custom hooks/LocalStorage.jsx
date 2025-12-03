import React, { useState,useEffect } from 'react'

const useLocalStorage=(key,intialvalue)=>{
     // 🧠 Load from localStorage when the hook runs
    const [value,setValue]=useState(()=>{
        try{
            const storedValue=localStorage.getItem(key)
            return storedValue ? JSON.parse(storedValue):intialvalue
        }catch(error){
             console.error("Error reading from localStorage:", error);
            return intialvalue;
        }
    })
  useEffect(()=>{
    try{
        localStorage.setItem(key,JSON.stringify(value))
    }catch(error){
        console.error("Error saving to localStorage:", error);
    }
  },[key,value])
  return[value,setValue]
}


const LocalStorage = () => {
    const[theme,setTheme]=useLocalStorage("theme","light")
  return (
   <>
     <div>
        <h2>{theme}</h2>
        <button onClick={()=>setTheme(theme==="light"?"dark":"light")}>toggle theme</button>
     </div>
   </>
  )
}

export default LocalStorage
