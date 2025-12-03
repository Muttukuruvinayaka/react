import { useState } from "react";

const Input = () => {
  const [formData,setFormdata]=useState({
    name:"",
    email:"",
    password:""
  });
  const handleChange=(e)=>{
   const{name,value}=e.target
   setFormdata((prev)=>({
    ...prev,
    [name]:value
   }))
  }
  const handleSubmit=(e)=>{
    e.preventDefault();
    console.log("form submitted",formData);
    alert(`welcome,${formData.name}!`) 
  }
  return (
    <>
     <div>
      <form  onSubmit={handleSubmit}>
        <label >name:</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange}  required/> <br />
        <label htmlFor="" >email:</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} required /> <br />
        <label htmlFor="">password:</label>
        <input type="password" name="password" value={formData.password} onChange={handleChange} required/><br />

        {/* <input type="text" value={formData.name} onChange={(e)=>setFormdata(e.target.value)}/> */}
        <button type="submit"  >submit</button>
        
      </form>
     </div>
    </>
  );
};

export default Input;
