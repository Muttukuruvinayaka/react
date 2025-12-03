import React, { useReducer } from "react";



function TextEditor() {
  
 // Reducer function
  const editorReducer=(state, action)=> {
  switch (action.type) {
    case "SET_TEXT":
      return {
        past: [...state.past, state.present], // save current text to past
        present: action.payload,             // new text
        future: [],                          // clear redo history
      };

    case "UNDO":{
          if (state.past.length === 0) return state; // nothing to undo
      const previous = state.past[state.past.length - 1];
      return {
        past: state.past.slice(0, state.past.length - 1),
        present: previous,
        future: [state.present, ...state.future], // add current to future for redo
      };
    }

    case "REDO":{
         if (state.future.length === 0) return state; // nothing to redo
      const next = state.future[0];
      return {
        past: [...state.past, state.present],
        present: next,
        future: state.future.slice(1),
      };
    }
     

    default:
      return state;
  }
}
  const initialState = {
    past: [],
    present: "",
    future: [],
  };

  const [state, dispatch] = useReducer(editorReducer, initialState);

  return (
    <div style={{ padding: "20px" }}>
      <h2> Text Editor with Undo/Redo</h2>

      <textarea
        rows="5"
        cols="50"
        value={state.present}
        onChange={(e) => dispatch({ type: "SET_TEXT", payload: e.target.value })}
        placeholder="Type something..."
        style={{ marginBottom: "10px" }}
      />

      <div>
        <button
          onClick={() => dispatch({ type: "UNDO" })}
          disabled={state.past.length === 0}
          style={{ marginRight: "5px" }}
        >
          Undo
        </button>

        <button
          onClick={() => dispatch({ type: "REDO" })}
          disabled={state.future.length === 0}
        >
          Redo
        </button>
      </div>

      <div style={{ marginTop: "10px" }}>
        <strong>Current Text:</strong>
        <p>{state.present}</p>
      </div>
    </div>
  );
}

export default TextEditor;
