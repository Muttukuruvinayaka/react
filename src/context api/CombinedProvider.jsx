import React,{useState} from 'react'
import { ThemedContext } from "./ThemedContext";
import { AuthContext } from "./AuthContext";

const CombinedProvider = ({children}) => {
    //  Theme context state
  const [theme, setTheme] = useState("light");
  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  //  Auth context state
  const [user, setUser] = useState({ name: "Vinay", loggedIn: true });
  const login = (name) => setUser({ name, loggedIn: true });
  const logout = () => setUser({ name: "", loggedIn: false });
  return (
    <ThemedContext.Provider value={{ theme, toggleTheme }}>
      <AuthContext.Provider value={{ user, login, logout }}>
        {children}
      </AuthContext.Provider>
    </ThemedContext.Provider>
  )
}

export default CombinedProvider
