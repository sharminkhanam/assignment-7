import React, { useContext, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { StatedContext } from '../../context/statsCont';
import { toast } from 'react-toastify';
import { MdDelete } from "react-icons/md";
import { IoIosArchive } from "react-icons/io";
import { HiMiniBellSnooze } from "react-icons/hi2";
import { IoCall } from "react-icons/io5";
import { IoDocumentTextSharp } from "react-icons/io5";
import { FaVideo } from "react-icons/fa6";





const FriendDetails = () => {
    const {id}= useParams();
    const [friends, setFriends] = useState([]);
    const [loading, setLoading] = useState(true)
    useEffect(()=>{
        const fetchData = async()=>{
            const res = await fetch ("/data.json");
            const data = await res.json();
            console.log(data);

            setTimeout (()=> {
                  setFriends(data);
            setLoading(false)
            }, 2000)
          

        }
        fetchData ();
        
    }, [])
    const expectedFriend = friends.find((friend) => friend.id == id)
     const {star, setStar} = useContext(StatedContext);
     console.log(star, 's')
    if(loading){
        return <h4>loadinng...</h4>    
       
    }
    const handelClick = (type) => {
        const newAdded = {
            id: new Date().toISOString(),
            type,
            title : `${type} with ${expectedFriend.name}`,
            date : new Date(). toISOString(),
            name : expectedFriend.name,
            email: expectedFriend.email,
            picture : expectedFriend.picture
        }
        setStar([...star, newAdded ]) ;
        toast.success(`${type} with ${expectedFriend.name}  ` )
    }


 
    console.log(id, 'params');
    console.log(friends, loading);
    console.log(expectedFriend , 'expected');

       const getStatus = (status)=>{
        if(status === "overdue") return "bg-red-300 text-white w-20 h-7";
        if(status === "al-most due") return "bg-yellow-300 text-white w-20 h-7";
        if(status === "on-track") return"bg-green-300 text-white w-20 h-7";
    }
    return (
        <div className='container mx-auto p-12'>
            <div className='flex gap-6 justify-center items-center mt-8 p-10'>
                <div className=' items-center text-center'>
                    <div className=' card card-body w-96 bg-base-300 rounded-md space-y-3'>
                        <div className='mx-auto p-6 items-center'>
                            <img src={expectedFriend.picture} alt="picture" className='max-w-md mx-auto'/>
                        </div>
                          
                <h3>{expectedFriend.name}</h3>
                <p className={` px-3 py-1 rounded-full text-xs font-bold text-center ml-28 ${getStatus(expectedFriend.status)}`}>
                {expectedFriend.status}</p>
                <p>{expectedFriend.bio}</p>
                <p>{expectedFriend.email}</p>
                    </div>
                  
               
                <div className='flex flex-col space-y-3 mt-5'>
                    <button className='btn bg-base-300'> <HiMiniBellSnooze /> Snooze 2 Weeks</button>
                    <button className='btn bg-base-300'> <IoIosArchive /> Archive</button>
                    <button className='btn bg-base-300 text-red-500'> <MdDelete className='text-red-500'/> Delete</button>
                </div>
               </div>
               <div>
                      <div className='flex space-x-5 '>
                        <div className=" bg-gray-300 rounded-md card-body  items-center">
                            
                          
                            <p>{expectedFriend.days_since_contact}</p>
                            <h2>Days Since Contact</h2>
                        </div>
                        <div className=" bg-gray-300 rounded-md card-body items-center">
                            
                            <p >
                                {expectedFriend.goal}</p>
                            <h2>Goals (Days)</h2>
                        </div>
                        <div className=" bg-gray-300 rounded-md card-body items-center">
                           
                            <p>{expectedFriend.next_due_date}</p>
                            <h2>Next Due</h2>
                        </div>
                      </div>
                           <div className='flex mt-6 bg-gray-200 p-4'>
                            <div className='space-y-2'>
                            <h4>Relationship Goal</h4>
                            <p>Connect every 30 days</p>
                            </div>
                              <div className='mt-3'>
                            <button className=' btn ml-40 p-4'>Edit</button>
                        </div>
                        </div>   
                        
                <div className='mt-4 bg-gray-200 space-y-3 p-5'>
                      <h2>Quick Check-In</h2>
                    
                      <div className='flex space-x-4 '>
                        <div className=' rounded-md '>
                     <button className='btn bg-base-100 flex flex-col items-center gap-1' 
                     onClick={()=>handelClick ("Call")}>   
                     <IoCall />
                    <span> Call</span></button>
                   </div>
                   <div>
                         <button className='btn bg-base-100 flex flex-col items-center gap-1'
                          onClick={() =>handelClick("Text")}> <IoDocumentTextSharp />
                          <span>Text</span>
                          </button>
                   </div>
                   <div>
                        <button className='btn bg-base-100  flex flex-col items-center gap-1' 
                        onClick={()=>handelClick ("Video")}> <FaVideo /><span>Viedo</span></button>
                   </div>
                        </div>      
                   
                    
            </div>
               </div>

              

            </div>
            
            
          
         
        </div>
    );
};

export default FriendDetails;