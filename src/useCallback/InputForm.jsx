import React from 'react'

const InputForm = React.memo(({ label, value, onChange }) => {
     console.log(`Rendering ${label} `);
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

export default InputForm
