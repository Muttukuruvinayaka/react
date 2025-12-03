import React, { useState } from 'react'

const ThemeSwitcher = () => {
    const[darkMode,setDarkMode]=useState(false)
    const toggleTheme=()=>{
        setDarkMode((prev)=>!prev)
    }
    const themeStyle={
        backgroundColor:darkMode?"#222":"#fff",
        color:darkMode?"#fff":"#222",
        width:"500px"
    }
  return (
    <>
    <div style={themeStyle}>
       <h1>{darkMode ? "🌙 Dark Mode" : "🌞 Light Mode"}</h1>
       <button onClick={toggleTheme}>
        Switch to {darkMode ? "Light 🌞" : "Dark 🌙"}
       </button>
    </div>
    </>
  )
}

export default ThemeSwitcher
