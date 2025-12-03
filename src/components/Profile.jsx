import React from 'react'

const Profile = ({name,imageUrl}) => {
  return (
    <>
    <div>
        <form >
            <input placeholder='username' style={{padding:"10px",fontSize:"20px"}} />
        </form>
        <h3>{name}</h3>
        <img src={imageUrl} alt="" />
    </div>
    </>
  )
} 
export default Profile
