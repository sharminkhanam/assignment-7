import React from 'react';
import { NavLink } from 'react-router';
import logoImg from "../../../assets/images/logo.png"
import { HiHome } from "react-icons/hi2";
import { RiTimeLine } from "react-icons/ri";
import { ImStatsDots } from "react-icons/im";

const Navbar = () => {
    return (
        <div className=''>
           <div className="navbar bg-base-300 shadow-sm">
  <div className="flex-1">
    <img src={logoImg} alt="" />
  </div>
  <div className="flex-none">
    <ul className="flex gap-5 ">
    <li className='flex '>
        <NavLink to={'/'} className={({isActive})=> `  p-4 rounded-md flex gap-1 ${isActive ? "bg-green-900 text-white" : ""}`}>
         <HiHome/>Home</NavLink>
         </li>
        <li ><NavLink to={'/timeline'} className={({isActive})=> ` flex text-center p-4 rounded-md gap-1 ${isActive ? 
          "bg-green-900 text-white" : ""}`}> 
        <RiTimeLine className='mt-1'/> TimeLine</NavLink></li>
        <li><NavLink to={'/charts'} className={({isActive})=> ` p-4 rounded-md flex gap-1 ${isActive ? 
        "bg-green-900 text-white"
         : ""}`}> 
        <ImStatsDots />Stats</NavLink></li>
       
       
  
    
    </ul>
  </div>
</div>
        </div>
    );
};

export default Navbar;