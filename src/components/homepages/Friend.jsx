import React from 'react';
import { Link } from 'react-router';



const Friend = ({friend}) => {
  
    const getStatus = (status)=>{
        if(status === "overdue") return "bg-red-500 text-white w-20 h-7"
        if(status === "all-most due") return "bg-yellow-500 text-white w-24 h-7";
        if(status === "on-track") return"bg-green-500 text-white w-20 h-7";
    }
    return (
        <div className='container mx-auto '>
            
        <Link to={`/friends/${friend.id}`} className="card bg-blue-900  ">
       
       
        <div className="card-body items-center space-y-2 mt-10">
             <img
            src={friend.picture}
            alt={friend.twitterImg} />
             <h1>{friend.name}</h1>
            <p>{friend.days_since_contact}</p>
         <div className='flex justify-between gap-2'>
        {
            friend.tags.map((tag, index)=>(
                <span key={index}
                className="bg-base-100 px-3 py-1 rounded-full  ">
                    {tag}
                </span>
            )

            )
        }
       </div>
       <p className={`px-3 py-1 rounded-full text-xs font-bold ${getStatus(friend.status)}`}>{friend.status}</p>
       
       
       <p></p>
      
            
          
        </div>
        </Link>
           
         
        </div>
    );
};

export default Friend;