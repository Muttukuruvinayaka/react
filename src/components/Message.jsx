import React from 'react'

const Message = ({text,obj}) => {
  
  return (
    <>
      <div>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nemo tempora molestiae nulla ratione officia odio similique ipsum doloribus eum rerum dolore ipsam, consequuntur tempore soluta exercitationem fugiat! Impedit, fuga sequi.</p>
        <h2>{text}</h2>
        {obj.map((user)=>(<p key={user.id}>
          my name is {user.name} and my age is {user.age}
        </p>))}
    </div>
    </>
  )
}
export default Message 
