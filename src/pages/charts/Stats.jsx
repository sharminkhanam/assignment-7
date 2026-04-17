import {  Cell, Legend, Pie, PieChart, Tooltip } from 'recharts';
import { StatedContext } from '../../context/statsCont';
import { useContext, useEffect, useState } from 'react';




// #region Sample data






function Stats() {
  
    const [ setFriends] = useState([]);
    const [ setLoading] = useState(true)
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
        
    }, [1000])
  const {star} = useContext(StatedContext);
  const counts = { Call: 0, Text: 0, Vedio: 0};

  star.forEach((t)=> {
    if(t.type === "Call") counts.Call++;
    if(t.type === "Text") counts.Text++;
    if(t.type === "Video") counts.Video++;
  }
   )    
    
    





const data = [
  { name: 'Call', value: 400, fill: '#0088FE' },
  { name: 'Text', value: 300, fill: '#00C49F' },
  { name: 'Video', value: 300, fill: '#FFBB28' },
  
];

  return (
    <div className='container mx-auto flex justify-center my-12 border border-2 p-12'>
      <div className='flex flex-col'>
          <h2 className='font-bold text-3xl'>Friendship Analytics</h2>
          <h3>By Interaction Type</h3>
      </div>
      
     
    
         <PieChart style={{ width: '100%', maxWidth: '500px', maxHeight: '80vh', aspectRatio: 1 }}
         className='items-cneter'>
          
      <Pie
        data={data}
        innerRadius="80%"
        outerRadius="100%"
        // Corner radius is the rounded edge of each pie slice
        cornerRadius="50%"
        fill="#8884d8"
        // padding angle is the gap between each pie slice
        paddingAngle={5}
        dataKey="value"
        isAnimationActive={true}
      
       
      />
      
         <Legend/>
         <Tooltip/>
     
    </PieChart>
    
     
    </div>
   
  );
}
export default Stats;