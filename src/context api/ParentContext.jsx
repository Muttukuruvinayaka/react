import React from 'react'
import GrandGrandChild from './GrandGrandChild'

const ParentContext = () => {
  return (
    <div>
       <h1>parent</h1>
       <GrandGrandChild/>
    </div>
  )
}

export default ParentContext
