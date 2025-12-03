import React,{useContext} from 'react'
import ContextUser from './ContextUser'

const ProfileContext = () => {
    const {user,setUser}=useContext(ContextUser)
    
  const handleLogout = () => {
    setUser({ ...user, loggedIn: false });
  };

  const handleLogin = () => {
    setUser({ name: "vinay", loggedIn: true });
  };

  return (
    <div>
      {user.loggedIn?(
        <>
          <h2>Welcome back, {user.name}!</h2>
          <button onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <>
          <h2>Please log in</h2>
          <button onClick={handleLogin}>Login</button>
        </>
      )}
    </div>
  )
}

export default ProfileContext
