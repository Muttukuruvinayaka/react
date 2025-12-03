import React, { useState } from 'react'

const Tabs = () => {
    const[activeTab,setActive]=useState("home")
  return (
    <>
      <div>
        <button onClick={()=>setActive("home")}>home</button>
        <button onClick={()=>setActive("about")}>about</button>
        <button onClick={()=>setActive("contact")}>contact</button>
      </div>
      <div>
        {activeTab==="home" && <h2>welcome to home</h2>}
        {activeTab==="about" && <h2>this about page </h2>}
        {activeTab==="contact" && <h2>contact:vinay@gamail.com</h2>}
      </div>
    </>
  )
}

export default Tabs
