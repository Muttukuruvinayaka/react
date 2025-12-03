import React, { useState } from "react";
import Child2 from "./Child2";

const Parent2 = () => {
  const [user, setUser] = useState({ name: "vinay", age: 25 });
  const [theme, setTheme] = useState("light");

  return (
    <>
      <div>
        <button onClick={() => setUser({ ...user, age: user.age + 1 })}>
          Increase Age
        </button>
        <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
          Toggle Theme
        </button>

        <Child2 user={user} theme={theme} />
      </div>
    </>
  );
};

export default Parent2;
