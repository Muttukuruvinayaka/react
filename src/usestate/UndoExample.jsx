import React, { useState } from "react";

const UndoExample = () => {
  const [text, setText] = useState("");           
  const [history, setHistory] = useState([]);     

  const handleChange = (e) => {
    setHistory([...history, text]);
    setText(e.target.value);
  };

  const handleUndo = () => {
    if (history.length === 0) return; 
    const prev = history[history.length - 1]; 
    setText(prev);                          
    setHistory(history.slice(0, -1));        
  };

  return (
    <div>
      <h2>Undo Example</h2>
      <input 
        type="text" 
        value={text} 
        onChange={handleChange} 
        placeholder="Type something..." 
      />
      <button onClick={handleUndo} disabled={history.length === 0}>
        Undo
      </button>

      <p>Current Text: {text}</p>
    </div>
  );
};

export default UndoExample;
