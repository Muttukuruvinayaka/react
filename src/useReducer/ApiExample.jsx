
import React,{useEffect, useReducer} from 'react'

const ApiExample = () => {
 const apiReducer=(state,action)=>{
    switch(action.type){
        case"Fetch-Start":
        return { loading: true, data: null, error: null };
        case"Fetch-Success":
        return{loading: false, data: action.payload, error: null};
        case"Fetch-Error":
        return{loading: false, data: null, error: action.payload};
        default:
        return state;
    }
  }
   const initialState = {
    loading: false,
    data: null,
    error: null,
    };
  const [state, dispatch] = useReducer(apiReducer, initialState);
  useEffect(()=>{
    const FetchData=async()=>{
      dispatch({type:"Fetch-Start"})
      try{
        const response=await fetch("https://fakestoreapi.com/products")
        const result=await response.json()
        dispatch({ type: "Fetch-Success", payload: result });
      }
      catch(error){
        dispatch({ type: "Fetch-Error", payload:error.message});
      }
    }
    FetchData()
  },[])
  return (
    <>
      <div style={{ padding: "20px" }}>
       <h2> API State Handling</h2>
       {state.loading && <p>Loading...</p>}
       {state.error && <p style={{ color: "red" }}>Error: {state.error}</p>}
       {state.data && (
        <div>
          <ul>
            {state.data.map((product)=>(<li>
              {product.title}
            </li>))}
            </ul>
            <h3>{state.title} </h3>
          {/* <p>{state.data.body}</p> */}
        </div>
        )}
      </div>
    </>
  )
}

export default ApiExample
