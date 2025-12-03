import React, { useReducer } from 'react'

const AuthApp = () => {
    const authReducer=(state,action)=>{
     switch(action.type){
       case "LOGIN":
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload, // user info comes from payload
      };
       case "LOGOUT":
      return {
        ...state,
        isAuthenticated: false,
        user: null,
      };

    default:
      return state;
     }
    }
    const intialState={
        isAuthenticated:false,
        user:null
    }
    const[state,dispatch]=useReducer(authReducer,intialState)
  return (
    <>
      <div style={{ padding: "20px" }}>
      <h2> Authentication Flow</h2>

      {state.isAuthenticated ? (
        <>
          <p>Welcome, <strong>{state.user.name}</strong> 🎉</p>
          <button onClick={() => dispatch({ type: "LOGOUT" })}>Logout</button>
        </>
      ) : (
        <>
          <p>You are not logged in.</p>
          <button
            onClick={() =>
              dispatch({
                type: "LOGIN",
                payload: { name: "Naveen", email: "naveen@example.com" },
              })
            }
          >
            Login
          </button>
        </>
      )}
    </div>
    </>
  )
}

export default AuthApp
