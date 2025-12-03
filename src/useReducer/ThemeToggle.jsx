import React,{useReducer}from 'react'

const ThemeToggle = () => {
    const themeReducer=(state,action)=>{
        switch(action.type){
          case"Toggle-Theme":
          return state==="light"?"dark":"light"
          default:
          return state
        }
    }
    const[theme,dispatch]=useReducer(themeReducer,"light")
    const styles = {
    backgroundColor: theme === "light" ? "#ffffff" : "#1a1a1a",
    color: theme === "light" ? "#000000" : "#ffffff",
  };
  return (
    <>
      <div style={styles}>
        <h1>{theme==="light"?"🌞 Light Theme" : "🌙 Dark Theme"}</h1>
          <button onClick={() => dispatch({ type: "Toggle-Theme" })}>
        Toggle Theme
        </button>
      </div>
    </>
  )
}

export default ThemeToggle
