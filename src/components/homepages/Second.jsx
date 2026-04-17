import React from 'react';

const Second = () => {
    return (
        <div className='container mx-auto mt-6'>
            <div className='grid grid-cols-4'>
            <div className="card bg-base-100 w-96 shadow-sm">

              <div className="card-body items-center">
                <h2 className="card-title">10</h2>
                <p>Total Friends</p>
              </div>
            </div>
             <div className="card bg-base-100 w-96 shadow-sm">

              <div className="card-body items-center">
                <h2 className="card-title">3</h2>
                <p>On Track</p>
              </div>
            </div>
             <div className="card bg-base-100  w-96 shadow-sm">

              <div className="card-body items-center">
                <h2 className="card-title">6</h2>
                <p>Need Attention</p>
              </div>
            </div>
             <div className="card bg-base-100 w-96 shadow-sm">

              <div className="card-body items-center">
                <h2 className="card-title">12</h2>
                <p>Interactions This Month</p>
              </div>
            </div>

            </div>
        </div>
    );
};

export default Second;