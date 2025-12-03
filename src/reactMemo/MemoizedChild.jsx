
import React from 'react'

const MemoizedChild = React.memo(({age,name}) => {
    console.log("child rendered");
    
  return (
    <div>
      <h1>name:{name}</h1>
      <h2>age:{age}</h2>
    </div>
  )
})

export default MemoizedChild
