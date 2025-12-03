import React from 'react'

const Button = ({bgcolor,data}) => {
  return (
    <>
    <div style={{backgroundColor:bgcolor,padding:"15px"}}>
      <button >clickme</button>
      {data.map((num)=>(<p key={num}>my name is {num.name},i am {num.role}</p>))}
    </div>
    </>
  )
}
export default Button

