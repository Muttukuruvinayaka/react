import React,{useReducer} from 'react'

const ModalApp = () => {
   const modalReducer = (state, action) => {
    switch (action.type) {
      case "OPEN_MODAL":
        return { ...state, [action.modal]: true };
      case "CLOSE_MODAL":
        return { ...state, [action.modal]: false };
      default:
        return state;
    }
  };
  const initialState = {
    loginModal: false,
    signupModal: false,
    settingsModal: false,
  };
  const [state, dispatch] = useReducer(modalReducer, initialState);

  return (
    <div style={{ padding: "20px" }}>
      <h2> Modal Management</h2>

      <button onClick={() => dispatch({ type: "OPEN_MODAL", modal: "loginModal" })}>
        Open Login Modal
      </button>
      <button onClick={() => dispatch({ type: "OPEN_MODAL", modal: "signupModal" })}>
        Open Signup Modal
      </button>
      <button onClick={() => dispatch({ type: "OPEN_MODAL", modal: "settingsModal" })}>
        Open Settings Modal
      </button>

      {/* Login Modal */}
      {state.loginModal && (
        <div style={{ background: "#fff", padding: "20px" }}>
          <h2>Login</h2>
          <p>Login form goes here...</p>
          <button onClick={() => dispatch({ type: "CLOSE_MODAL", modal: "loginModal" })}>
            Close
          </button>
        </div>
      )}

      {/* Signup Modal */}
      {state.signupModal && (
        <div style={{ background: "#fff", padding: "20px" }}>
          <h2>Signup</h2>
          <p>Signup form goes here...</p>
          <button onClick={() => dispatch({ type: "CLOSE_MODAL", modal: "signupModal" })}>
            Close
          </button>
        </div>
      )}

      {/* Settings Modal */}
      {state.settingsModal && (
        <div style={{ background: "#fff", padding: "20px" }}>
          <h2>Settings</h2>
          <p>Settings options go here...</p>
          <button onClick={() => dispatch({ type: "CLOSE_MODAL", modal: "settingsModal" })}>
            Close
          </button>
        </div>
      )}
    </div>
  )
}

export default ModalApp
