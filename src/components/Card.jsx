import React from 'react'

const Card = ({title,children}) => {
  return (
    <>
    <div style={{border:"1px solid red",padding:"10px",margin:"10px"}}>
         <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Velit, accusamus!</p>
         <h2>{title}</h2>
         <h2>{children}</h2>
    </div>
    </>
  )
}

export default Card
