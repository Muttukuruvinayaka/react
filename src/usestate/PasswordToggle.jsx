import React, { useState } from "react";

function PasswordToggle() {
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);

  return (
    <div >
      <label >
        Password
        <div >
          <input
            type={visible ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            
          />
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-pressed={visible}
            aria-label={visible ? "Hide password" : "Show password"}
            style={{ padding: "8px 10px", cursor: "pointer" }}
          >
            {visible ? "Hide" : "Show"}
          </button>
        </div>
      </label>

      <div >
        Current value: {password ? "•".repeat(password.length) : ""}
      </div>
    </div>
  );
}

export default PasswordToggle
