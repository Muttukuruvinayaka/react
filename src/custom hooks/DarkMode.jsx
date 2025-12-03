import React,{useState,useEffect} from 'react'

const useDarkMode=()=>{
      //  Load initial theme from localStorage or default to light
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const storedTheme = localStorage.getItem("dark-mode");
    return storedTheme ? JSON.parse(storedTheme) : false;
  });

  //  Apply theme to document.body & save in localStorage
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }

    localStorage.setItem("dark-mode", JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  //  Toggle function
  const toggleDarkMode = () => setIsDarkMode((prev) => !prev);

  //  Return current state and toggle function
  return [isDarkMode, toggleDarkMode];
}

const DarkMode = () => {
     const [isDarkMode, toggleDarkMode] = useDarkMode();
  return (
    <div>
       <h2>{isDarkMode ? "🌙 Dark Mode" : "☀️ Light Mode"}</h2>
      <button onClick={toggleDarkMode}>
        Switch to {isDarkMode ? "Light" : "Dark"} Mode
      </button>
    </div>
  )
}

export default DarkMode
