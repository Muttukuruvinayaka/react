import React from 'react'

const Child2 = React.memo(({user,theme}) => {
     console.log("Child rendered");
  return (
    <div>
        <h3>{user.name}</h3>
        <p>Age: {user.age}</p>
        <p>Theme: {theme}</p>
      </div>
  )
},
  (prevProps, nextProps) => {
    // Only re-render if "user" changes
    return (
      prevProps.user.name === nextProps.user.name &&
      prevProps.user.age === nextProps.user.age
     
    );
   }

)

export default Child2
