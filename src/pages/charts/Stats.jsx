import {  Cell, Legend, Pie, PieChart, Tooltip } from 'recharts';
import { StatedContext } from '../../context/statsCont';
import { useContext, useEffect, useState } from 'react';




// #region Sample data






function Charts() {
  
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
  star.forEach(t=> counts[t.type]++)

  const data = [
  { name: 'Call', value:200,  fill: '#0088FE', },
  { name: 'Text',  fill: '#FFBB28'},
  { name: 'vedio', value: counts.Vedio,  fill: '#FF8042' },
  
];
  const COLORS = ['#0088FE',  '#FFBB28','#FF8042'];
  return (
    <div className='container mx-auto flex justify-center my-12'>
      <h2>Friend Charts</h2>
         <PieChart style={{ width: '100%', maxWidth: '500px', maxHeight: '80vh', aspectRatio: 1 }} responsive>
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
      {
        data.map((entry, index)=>(<Cell key={index} fill={COLORS[index]}/>)
          
        )
      }
         <Legend/>
         <Tooltip/>
     
    </PieChart>
    </div>
   
  );
}
export default Charts;