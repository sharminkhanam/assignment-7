
import React, { useEffect, useState } from 'react';
import Friend from '../../components/homepages/Friend';

const TimeLine = () => {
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
    console.log(friends, loading)
  return (
    <div>
     { loading ? (<div className='flex justify-center items-center'><FadeLoader color="red"/></div>) : (<div className='grid grid-cols-4 gap-5'>
                 {
                friends.map((friend,id)=> {
                    return <Friend key={id} friend={friend}></Friend>

                })
            }
            </div>)}
    </div>
  );
};

export default TimeLine;