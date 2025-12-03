import React from "react";
import { NavLink } from "react-router-dom";

const Navbar =()=>{
   return(
    <>
      <ul style={{listStyle:"none",display:"flex",justifyContent:"space-evenly",alignItems:"center",color:"white",fontSize:"20px",backgroundColor:"skyblue",height:"10vh",width:"100vw"}}>
        <NavLink to="/" style={{textDecoration:"none"}}> <li>Home</li></NavLink>
        <NavLink to="/about"  style={{textDecoration:"none"}}><li>About</li></NavLink>
        <NavLink to="/product"  style={{textDecoration:"none"}}> <li>Product</li></NavLink>
        <NavLink to="/support"  style={{textDecoration:"none"}}> <li>Support</li></NavLink>
        <NavLink to="/contact"  style={{textDecoration:"none"}}><li>Contact</li></NavLink>
      </ul>
    </>
   )
}

export default Navbar