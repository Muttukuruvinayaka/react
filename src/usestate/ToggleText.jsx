import React, { useState } from 'react'

const ToggleText = () => {
    const[show,setShow]=useState(true)
    const[isBlue,setColor]=useState(true)
    const[isRed,setRed]=useState(false)
    const[text,setText]=useState("")
    const[saved,setSaved]=useState("")
    const[liked,setLiked]=useState(false)
  return (
   <>
      <div> 
         {/* show and hide text */}
         <button onClick={()=>setShow(!show)}>
            {show?"hide text":"show text"}
         </button>
         {show && <h2>This is the toggled text!</h2>}
         {/* background color toggle */}
         <h2 style={{backgroundColor:isBlue?"lightblue":"lightgreen"}}>The background color is {isBlue ? "Light Blue" : "Light Green"}</h2>
         <button onClick={()=>setColor(!isBlue)}>clickme</button>
         {/* background color */}
        <h2 style={{backgroundColor:isRed?"cornflowerblue":"transparent"}}>backgroundColor</h2>
         <button onClick={()=>setRed(!isRed)} >changecolor</button>
        {/* Input Box – Capture and display text typed into an input field. */}
        <form action="">
          <input type="text" value={text} onChange={(e)=>setText(e.target.value)}   placeholder='name'/>
        </form>
        <p>{text}</p>
         <p>{text.length}</p>
          <form action="">
            <label htmlFor="">name:</label>
            <input type="text" placeholder='type to save' value={saved} onChange={(e)=>setSaved(e.target.value)}/> <br />
            <button type='submit'>saved</button> 
            <p>{saved}</p>
          </form>
          {/* liked and disliked */}
          <button onClick={()=>setLiked(!liked)}>{liked?"unlike👎":"like 👍"}</button>
      </div>
   </>
  )
}

export default ToggleText
