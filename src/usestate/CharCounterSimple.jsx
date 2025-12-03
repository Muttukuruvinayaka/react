import { useState } from "react"

const CharCounterSimple=()=>{
    const[text,setText]=useState("")
    return(
        <>
          <div>
            <label>enter text
             <textarea value={text}  onChange={(e)=>setText(e.target.value)}></textarea>
             </label>
             <div>{text.length}</div>
          </div>
        </>
    )
}
export default CharCounterSimple