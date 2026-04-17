import React, { useEffect, useState } from 'react';
import Friend from './Friend';
import { FadeLoader } from 'react-spinners';
import { Link } from 'react-router';

const Friends = () => {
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
            }, 1000)
          

        }
        fetchData ();
        
    }, [])
    console.log('friends', friends);
    console.log(loading, "loading")
    return (
        <div className='container mx-auto gap-4'>
           <h2 className='font-bold text-4xl mt-10 mb-10'>Your Friends</h2>
           { loading ? (<div className='flex justify-center items-center'>
            <FadeLoader color="red"/></div>) : 
            (<div className='grid grid-cols-4 gap-5'>
                 {
                friends.map((friend,id)=> {
                    return <Friend key={id} friend={friend}></Friend>

                })
            }
            </div>)}
            <Link to={'/friends'}>
            <button className='btn btn-success items-center'>View all</button>
            </Link>
           
        </div>
    );
};

export default Friends;