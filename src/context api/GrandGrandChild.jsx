import React,{useContext} from 'react'
import UserContext from './UserContext'

const GrandGrandChild = () => {
   console.log(" Counter rendered");
    const {contextName,count,onCount}=useContext(UserContext)
  return (
    <div>
      <h1>GrandGrandChild</h1>
      <h2>{contextName}</h2>
       <h3>{count}</h3>
       <button onClick={onCount}>increment</button>
    </div>
  )
}
export default GrandGrandChild
