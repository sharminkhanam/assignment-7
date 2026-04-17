
import { useContext, useState } from 'react';
import { StatedContext } from '../context/statsCont';
import { IoCall, IoDocumentTextSharp } from 'react-icons/io5';
import { FaVideo } from 'react-icons/fa6';





const TimeLine= () => {
    const {star} = useContext(StatedContext);
    //console.log(star,'s')
    const [filter, setFilter] = useState("All");
    const [search , setSearch] = useState("")
    const filterData = star 
    .filter((item)=> {
        if(filter === "All") return true;
        return item.type === filter;
    })
    .filter((item)=> item.name.toLowerCase().includes(search.toLowerCase()))
    .filter((item)=>
    item.name).sort((a,b)=> new Date(b.date)- new Date (a.date));

  
  
    return <div >
            <h2 className='font-bold text-3xl '>TimeLine</h2>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mt-6 p-8">

        <div className='flex flex-col'>
        

        <select 
        Value = {filter}
        onChange={(e)=>setFilter(e.target.value)}
        className='border p-2 rounded w-full md:w-40'
        >
             <option value="All">All</option>
        <option value="Call">Call</option>
        <option value="Text">Text</option>
        <option value="Video">Video</option>
        </select>

        
        </div>
         

       
      
        
  
  

        <div className='flex text-left'> 

                  {
        ["All","Call", "Text", "Video"].map((type)=>(
                <button key={type} onClick={()=> setFilter(type)}
                className={`px-3 py-1 border rounded ${filter === type ? "bg-blue-500 text-white" : ""}`}
                >                       
           
                        {type}
                </button>
            ))
        }

        
        </div>
        
       
        </div>
       
       
       <div className='container mx-auto p-12 gap-8'>
             {
           
           filterData.length == 0 ? <h2>no Founds</h2> :filterData.map((item, ind)=> {
                return <div key={ind}> 
                
                <div className=' border border-2 border-b-gray-800 shadow rounded-md w-100 space-y-4'>
                    <div className=''>
                         <div>
                        <img src={item.picture} alt="" />
                    </div>
                    <h1>{item.name}</h1>
                    <div>
                        
                        <h3>{new Date(item.date).toLocaleDateString()}</h3>
                        <h3>{item.email}</h3>
                    </div>
                    </div>
                   
                     <h2>
                    {item.type === "Call" && <IoCall /> }
                     {item.type === "Text" && <IoDocumentTextSharp />}
                     {item.type === "Viedo" && <FaVideo />}
                     {" " }
                     {item.title}
                     
                </h2>
                
                </div>
                

               
               

                </div>
            })
            
        }
       </div>
        
       
    </div>
        
       
    ;
};

export default TimeLine;





