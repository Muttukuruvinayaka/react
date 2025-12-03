import React,{useContext}from 'react'
import ThemeContext from './ThemeContext'

const ToggleChild = () => {
    console.log("🟡 ThemeDisplay rendered");
    const {theme,toggleTheme}=useContext(ThemeContext)

     const buttonStyle = {
    marginTop: "10px",
    padding: "10px 20px",
    backgroundColor: theme === "light" ? "#222" : "#eee",
    color: theme === "light" ? "#fff" : "#000",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  };
  return (
    <div>
       <button onClick={toggleTheme} style={buttonStyle}>
        {theme==="light"?"dark":"light"}
       </button>
    </div>
  )
}

export default ToggleChild
