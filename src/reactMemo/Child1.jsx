import React from "react";

const Child1 = React.memo(({ user }) => {
  console.log("Child rendered");
  return (
    <div >
      
      <div>Name: {user.name}</div>
      <div>Age: {user.age}</div>
    </div>
  );
});

export default Child1;
