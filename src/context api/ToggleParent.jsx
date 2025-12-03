import React,{useContext} from 'react'
import ToggleChild from './ToggleChild'
import ThemeContext from './ThemeContext';


const ToggleParent = () => {
    const {theme}=useContext(ThemeContext)
    const parentStyle = {
    padding: "20px",
    borderRadius: "10px",
    backgroundColor: theme === "light" ? "#f8f8f8" : "#333",
    color: theme === "light" ? "#000" : "#fff",
  };
  return (
    <div style={parentStyle}>
        <p>{theme}</p>
      <ToggleChild/>
    </div>
  )
}

export default ToggleParent
