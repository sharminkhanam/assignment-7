import { useState } from "react";
import { StatedContext } from "./statsCont";




 const StatsContext = ({children}) => {
     const [star, setStar] = useState([])
     console.log(star, "star")
        const data = {
        star, setStar

    }
   
   
    return (
      
            <StatedContext.Provider value={data}>{children}</StatedContext.Provider>
    
    );
};

export default StatsContext;