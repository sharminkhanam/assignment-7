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
        toast.success(`${type} success` )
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
        <div className='container mx-auto '>
            <div className='flex gap-6 justify-center items-center'>
                <div className='left bg-gray p-6 items-center'>
                    <div className='bg-base-300 '>
                        <div className='mx-auto p-6 items-center'>
                            <img src={expectedFriend.picture} alt="picture" />
                        </div>
                          
                <h3>{expectedFriend.name}</h3>
                <p className={` px-3 py-1 rounded-full text-xs font-bold text-center  ${getStatus(expectedFriend.status)}`}>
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
                <div className='bg-red-200'>
                <div className='grid grid-cols-3'>
                    <div className='right'>
                  
                    <div className='flex'>
                        
                        <div className=" card-body items-center">
                            
                          
                            <p>{expectedFriend.days_since_contact}</p>
                            <h2>Days Since Contact</h2>
                        </div>
                        <div className=" card card-body items-center">
                            
                            <p >
                                {expectedFriend.goal}</p>
                            <h2>Goals (Days)</h2>
                        </div>
                        <div className="card-body items-center">
                           
                            <p>{expectedFriend.next_due_date}</p>
                            <h2>Next Due</h2>
                        </div>
                    </div>
                    </div>
                        
                </div>
                 
                    <div className='flex justify-between'>
                            <div>
                                <h4>Relationship Goal</h4>
                            <p>Connect every 30 days</p>
                            </div>
                              <div>
                            <button>Edit</button>
                        </div>
                        </div>
                      
                        
                <div>
                      <h2>Quick Check-In</h2>
                    
                            
                    <button className='btn bg-base-100 ' onClick={()=>handelClick ("Call")}>   <IoCall />Call</button>
                    <button className='btn bg-base-100 ' onClick={() =>handelClick("Text")}> <IoDocumentTextSharp />Text</button>
                    <button className='btn bg-base-100 ' onClick={()=>handelClick ("Video")}> <FaVideo />Video</button>
            </div>
                </div>
            </div>
            
            
          
         
        </div>
    );
};

export default FriendDetails;