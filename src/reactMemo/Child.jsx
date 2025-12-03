import React from "react";

const Child = React.memo (({ city }) => {
  console.log("Child rendered");
  return (
    <div>
      <h2>{city}</h2>
    </div>
  );
});

export default Child;

