import React, { useReducer } from "react";


function Stepper() {
// Reducer
const stepReducer=(state, action)=>{
  switch (action.type) {
    case "NEXT":
      return {
        ...state,
        step: Math.min(state.step + 1, state.totalSteps), // don’t go beyond last step
      };
    case "PREVIOUS":
      return {
        ...state,
        step: Math.max(state.step - 1, 1), // don’t go below step 1
      };
    case "RESET":
      return { ...state, step: 1 };
    default:
      return state;
  }
}
  const initialState = {
    step: 1,
    totalSteps: 3, // number of steps
  };

  const [state, dispatch] = useReducer(stepReducer, initialState);

  return (
    <div style={{ padding: "20px" }}>
      <h2>📑 Stepper / Progress Tracker</h2>

      <div style={{ marginBottom: "20px" }}>
        <p>
          Step {state.step} of {state.totalSteps}
        </p>

        {/* Step Content */}
        {state.step === 1 && <p>Step 1: Enter personal info</p>}
        {state.step === 2 && <p>Step 2: Enter contact details</p>}
        {state.step === 3 && <p>Step 3: Review & Submit</p>}
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={() => dispatch({ type: "PREVIOUS" })}
        disabled={state.step === 1} 
        style={{ marginRight: "10px" }}
      >
        Previous
      </button>

      <button
        onClick={() => dispatch({ type: "NEXT" })}
        disabled={state.step === state.totalSteps}
        style={{ marginRight: "10px" }}
      >
        Next
      </button>

      <button onClick={() => dispatch({ type: "RESET" })}>Reset</button>
    </div>
  );
}

export default Stepper;
