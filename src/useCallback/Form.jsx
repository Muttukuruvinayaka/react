import React, { useState, useCallback } from "react";
import InputField from "./InputField";

const Form = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // ✅ Handlers wrapped with useCallback
  const handleNameChange = useCallback((value) => {
    setName(value);
  }, []);

  const handleEmailChange = useCallback((value) => {
    setEmail(value);
  }, []);

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      console.log("Form submitted:", { name, email });
      alert(`Form submitted!\nName: ${name}\nEmail: ${email}`);
    },
    [name, email] // depends on latest form values
  );

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h2>Signup Form</h2>

        <InputField label="Name" value={name} onChange={handleNameChange} />
        <InputField label="Email" value={email} onChange={handleEmailChange} />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Form;
