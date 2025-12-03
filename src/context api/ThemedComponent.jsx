import {useContext,useState,createContext} from "react";

const ThemeContext=createContext();
export const ThemeProvider=({children})=>{
    const [theme,setTheme]=useState("light")
    const toggleTheme=()=>{
        setTheme((prev)=>(prev==="light"?"dark":"light"))
    }
    return(
        <div>
            <ThemeContext.Provider value={{theme, toggleTheme}}>
                {children}
            </ThemeContext.Provider>
        </div>
    )
}
export function ThemedComponent(){
    const {theme, toggleTheme}=useContext(ThemeContext)
    return(
        <div style={{backgroundColor:theme==="light"?"#fff":"#222", color:theme==="light"?"#000":"#fff"}}>
            <h1>{theme==="light"?"dark":"light"}</h1>
            <button onClick={toggleTheme}>Toggle Theme</button>
        </div>
    )
} 