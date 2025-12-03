import React, { useState } from "react";

const ChangeColor = () => {
  const [isBlue, setIsBlue] = useState(false);

  return (
    <div >
      
      <h2  style={{
        backgroundColor: isBlue ? "lightpink" : "transparent"
      }}>The background will change when you click the button</h2>

      <button
        onClick={() => setIsBlue(!isBlue)}>  
        Change Color
      </button>
    </div>
  );
};

export default ChangeColor;
