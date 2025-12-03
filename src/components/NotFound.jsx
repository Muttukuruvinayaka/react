import React from 'react'
import { useNavigate } from 'react-router-dom'

const NotFound = () => {
    const navigate=useNavigate()
    const onHandle=()=>{
        navigate("/")
    }
  return (
    <div>
      <p>page not found Go to Homepage</p>
      <button onClick={onHandle}>Go to Homepage</button>
    </div>
  )
}

export default NotFound
