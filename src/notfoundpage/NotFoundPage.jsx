import React from 'react';
import { Link } from 'react-router';

const NotFoundPage = () => {
    return (
       

    <div >


        <div className='container mx-auto text-center mt-100 '>
            <h2>404</h2>
            <h2>Opps! Page Not Found</h2>
            <p>The page you are loooking for does not exist.</p>
            <Link to= "/"><button className='btn btn-info font-bold'>Go Back Home</button></Link>
            
        </div>
     
    </div>
  );
};

export default NotFoundPage;