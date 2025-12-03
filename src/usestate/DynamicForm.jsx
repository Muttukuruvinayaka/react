import React, { useState } from "react";

const DynamicForm = () => {
  const [inputs, setInputs] = useState([{ id: 1, value: "" }]);

  // Handle input change
  const handleChange = (id, newValue) => {
    setInputs(
      inputs.map((input) =>
        input.id === id ? { ...input, value: newValue } : input
      )
    );
  };

  // Add new input
  const handleAdd = () => {
    const newId = inputs.length > 0 ? inputs[inputs.length - 1].id + 1 : 1;
    setInputs([...inputs, { id: newId, value: "" }]);
  };

  // Remove input
  const handleRemove = (id) => {
    setInputs(inputs.filter((input) => input.id !== id));
  };

  return (
    <div>
      <h2>Dynamic Form Fields</h2>

      {inputs.map((input) => (
        <div key={input.id} style={{ marginBottom: "8px" }}>
          <input
            type="text"
            value={input.value}
            onChange={(e) => handleChange(input.id, e.target.value)}
            placeholder={`Field ${input.id}`}
          />
          <button onClick={() => handleRemove(input.id)}>Remove</button>
        </div>
      ))}

      <button onClick={handleAdd}>Add Field</button>

      <h3>Form Data:</h3>
      <pre>{JSON.stringify(inputs, null, 2)}</pre>
    </div>
  );
};

export default DynamicForm;
