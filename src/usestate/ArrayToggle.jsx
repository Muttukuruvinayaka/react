import React, { useState } from 'react'

const ArrayToggle = () => {
    const [users,setUsers]=useState([
        { id:1,name:"vinay",active:false },
        {id:2,name:"rahul",active:false},
        {id:3,name:"sanjay",}
    ])
    const toggleActive=(id)=>{
        setUsers(
            users.map((user)=>
                user.id === id ?{...user,active:!user.active}:user
            )
        )
    }
  return (
   <>
    <div>
       <ul>
        {users.map((user)=>(<li key={user.id} onClick={toggleActive}>
            {user}
        </li>))}
       </ul>
    </div>
   </>
  )
}

export default ArrayToggle
