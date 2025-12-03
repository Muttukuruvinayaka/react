import React,{useContext} from 'react'
import { ThemedContext } from "./ThemedContext";
import { AuthContext } from "./AuthContext";

const ProfileDisplay = () => {
    const { theme, toggleTheme } = useContext(ThemedContext);
  const { user, login } = useContext(AuthContext);

  const bgColor = theme === "light" ? "#f5f5f5" : "#222";
  const textColor = theme === "light" ? "#222" : "#f5f5f5";
  return (
     <div
      style={{
        background: bgColor,
        color: textColor,
        padding: "20px",
        marginTop: "10px",
        borderRadius: "8px",
      }}
    >
      <h2>User Profile</h2>
      {user.loggedIn ? (
        <p>👋 Hello, {user.name}</p>
      ) : (
        <button onClick={() => login("Vinay")}>Login</button>
      )}

      <button onClick={toggleTheme} style={{ marginTop: "10px" }}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>
    </div>
  )
}

export default ProfileDisplay
