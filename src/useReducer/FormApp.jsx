import React, { useReducer } from "react";



const FormApp=()=> {
  // Reducer function for form
const formReducer=(state, action) =>{
  switch (action.type) {
    case "CHANGE_INPUT":
      return {
        ...state,
        [action.field]: action.value, // dynamic key update
      };

    case "RESET_FORM":
      return {
        name: "",
        email: "",
        password: "",
      };

    default:
      return state;
  }
}
  const [formState, dispatch] = useReducer(formReducer, {
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    dispatch({
      type: "CHANGE_INPUT",
      field: e.target.name, // which field (name/email/password)
      value: e.target.value, // the new value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formState);
    dispatch({ type: "RESET_FORM" }); // reset after submit
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Form Handling with useReducer</h2>

      <form onSubmit={handleSubmit}>
        {/* Name */}
        <input
          type="text"
          name="name"
          placeholder="Enter name"
          value={formState.name}
          onChange={handleChange}
        />
        <br />

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={formState.email}
          onChange={handleChange}
        />
        <br />

        {/* Password */}
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={formState.password}
          onChange={handleChange}
        />
        <br />

        <button type="submit">Submit</button>
      </form>

      <h3>Preview:</h3>
      <p>Name: {formState.name}</p>
      <p>Email: {formState.email}</p>
      <p>Password: {formState.password}</p>
    </div>
  );
}

export default FormApp;
