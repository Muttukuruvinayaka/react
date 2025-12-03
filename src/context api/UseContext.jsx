import React, { createContext } from "react";


// 1. Create the context
 const ThemeContext = createContext("light");

const UseContext = () => {
  return (
    // 2. Provide the context value to all child components
    <ThemeContext.Provider value="dark">
      <div>
        <h1>UseContext Example</h1>
      </div>
    </ThemeContext.Provider>
  );
};

export default UseContext;

