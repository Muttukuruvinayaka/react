import React,{useCallback,useState} from 'react'
import { NotificationContext } from './NotificationContext'

const NotificationProvider = ({children}) => {
     const [notification, setNotification] = useState(null);

  // Show notification with message & type
  const showNotification = useCallback((message, type = "info") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000); 
  }, []);

  // Hide manually (optional)
  const hideNotification = useCallback(() => {
    setNotification(null);
  }, []);

  return (
   <NotificationContext.Provider value={{notification,showNotification,hideNotification}}>
     {children}
     {notification&&(
          <div
          style={{
            position: "fixed",
            top: "20px",
            right: "20px",
            background:
              notification.type === "success"
                ? "green"
                : notification.type === "error"
                ? "red"
                : "gray",
            color: "white",
            padding: "10px 20px",
            borderRadius: "8px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
          }}
        >
          {notification.message}
        </div>
     )}
   </NotificationContext.Provider>
  )
}

export default NotificationProvider
