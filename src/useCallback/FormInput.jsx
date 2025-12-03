import React, { useState, useCallback } from "react";
import InputForm from "./InputForm";

const FormInput = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // ✅ Memoized handlers
  const handleNameChange = useCallback((value) => {
    setName(value);
  }, []);

  const handleEmailChange = useCallback((value) => {
    setEmail(value);
  }, []);
  return (
    <>
      <div>
        <h2>Signup Form</h2>

        <InputForm label="Name" value={name} onChange={handleNameChange} />
        <InputForm label="Email" value={email} onChange={handleEmailChange} />
      </div>
    </>
  );
};

export default FormInput;
