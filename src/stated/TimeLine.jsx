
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

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mt-6 p-8">
        <input type="text"
        placeholder='Search by name...' 
        className='border p-2 mb-4 w-76 rounded' 
        value={search} onChange={(e)=> 
        setSearch (e.target.value)}/>
        <div className='flex gap-3 flex-wrap'> 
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
                        
                        <h3>{item.date}</h3>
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





