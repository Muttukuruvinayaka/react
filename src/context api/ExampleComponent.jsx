import React, { useContext } from 'react'
import { NotificationContext } from './NotificationContext'

const ExampleComponent = () => {
    const{showNotification}=useContext(NotificationContext)
  return (
    <div>
       <button onClick={() => showNotification("Item added!", "success")}>
        Show Success
      </button>
      <button onClick={() => showNotification("Something went wrong!", "error")}>
        Show Error
      </button>
    </div>
  )
}

export default ExampleComponent
