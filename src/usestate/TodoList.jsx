import React, { useState } from 'react'

const TodoList = () => {
    const[task,setTask]=useState("")
    const[tasks,setTasks]=useState([])
    const[editIndex,setIndex]=useState(null)
    const handleAdd=(e)=>{
        e.preventDefault();
        if(editIndex!==null){
            const updated=[...tasks]
            updated[editIndex]=task
            setTasks(updated)
           setIndex(null)
        }else{
             setTasks(()=>[...tasks,task])
        }
       
        setTask("")
    }
    const handleEdit=(index)=>{
        setTask(tasks[index])
        setIndex(index)
    }
     const handleDelete = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };
    const add=(e)=>{
        setTask(e.target.value)
    }
  return (
   <>
    <div>
      <form action="" onSubmit={handleAdd}>
        <input type="text"value={task} onChange={add} />
        <button type="submit">{editIndex!==null?"update":"add"}</button>
      </form>

        <ul>
           {tasks.map((value,i)=>(<li key={i}>
            {value}{""}
            <button onClick={()=>handleEdit(i)}>edit</button>
            <button onClick={()=>handleDelete(i)}>delete</button>
           </li>))} 
        </ul>
    </div>
   </>
  )
}

export default TodoList
