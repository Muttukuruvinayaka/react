import React, { useRef } from 'react'

const UncontrolledForm = () => {
    const inputRef=useRef(null)
    const handleSubmit=(e)=>{
     e.preventDefault()
     const inputValue=inputRef.current.value
     alert(`${inputValue}`)
    }
  return (
    <>
     <div>
        <form onSubmit={handleSubmit} >
        <input type="text" ref={inputRef}/>
        <button type='submit'>submit</button>
        </form>
     </div>
    </>
  )
}

export default UncontrolledForm
