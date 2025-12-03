import React from 'react'

const InputFeild =React.memo(({label, value, onChange }) => {
     console.log(`Rendering input: ${label}`); // to see when it re-renders
  return (
    <>
      <div>
      <label>
        {label}:{" "}
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </label>
      </div>
    </>
   
  )
})

export default InputFeild
