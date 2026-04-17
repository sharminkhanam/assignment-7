import React from 'react';
import footerImg from "../../../assets/images/logo-xl.png"
import { FaInstagramSquare } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";

const Footer = () => {
    return (
        <div className=' bg-green-900'>
            <footer className="footer footer-horizontal footer-center   p-10">

    <img src={footerImg} alt="" />
    <p className="font-bold text-white">
      Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.
    </p>
    

 
    <div className="grid grid-flow-col gap-4">
        <div>
            <h2 className='font-bold text-2xl text-white'>Social Links</h2>
            <div className='flex space-x-2 text-white '>
                    <FaInstagramSquare  className='w-6 h-6 '/>
                    <FaFacebook  className='w-6 h-6'/>
                    <BsTwitterX  className='w-6 h-6'/>
            </div>
        

        </div>
      
     
    </div>
  <div className=''>
    <hr className='w-400'/>
  </div>
   <div className='flex justify-between mx-auto container'>
         <div className=''>
        <p className='text-white'>Copyright © {new Date().getFullYear()} - All right reserved</p>
        </div>
        <div className='flex gap-5'>
            <p className='text-white'>Privacy Policy </p>
            <p className='text-white'>Terms of Service </p>
            <p className='text-white'>Cookies</p>
        </div>
  
    </div>
     

</footer>
 
        </div>
    );
};

export default Footer;