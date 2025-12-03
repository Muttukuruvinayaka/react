import {useState} from 'react'

const ArrayRemove = () => {
    const[items,setItem]=useState(["apple","banana","grapes","orange","mango"]);
    const handleRemove=(indextoremove)=>{
     const remove=(items.filter((_,index)=>index!==indextoremove))
       console.log(remove)
       setItem(remove)
    }
  return (
    <div>
      <ul>
        {items.map((item,index)=>(<li key={index} onClick={()=>handleRemove(index)}>
          {item}
        </li>))}
      </ul>
    </div>
  )
}

export default ArrayRemove
