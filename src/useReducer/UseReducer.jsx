 import React, { useReducer } from 'react'
 
 const UseReducer = () => {
    const intialState={count:0}
    const reducer=(state,action)=>{
        switch(action.type){
            case "increment":
            return{count:state.count+1}
            case "decrement":
            return{count:state.count-1}
            default:
            return state
        }
    } 
    const[state,dispatch]=useReducer(reducer,intialState)
   return (
     <>
       <div>
          <h3>{state.count}</h3>
          <button onClick={()=>dispatch({type:"increment"})}>+</button>
          {state.count>0&&<button onClick={()=>dispatch({type:"decrement"})}>-</button>}
       </div>
     </>
   )
 }
 
 export default UseReducer
 