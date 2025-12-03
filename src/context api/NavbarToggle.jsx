import React,{useContext} from 'react'
import { AuthContext } from "./AuthContext";

const NavbarToggle = () => {
    const { user, logout } = useContext(AuthContext);
  return (
    <div>
       <span>Welcome {user.loggedIn ? user.name : "Guest"}</span>
      {user.loggedIn && (
        <button onClick={logout} style={{ background: "red", color: "white" }}>
          Logout
        </button>
      )}
    </div>
  )
}

export default NavbarToggle
