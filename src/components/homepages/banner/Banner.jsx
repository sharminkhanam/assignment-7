import React from 'react';
import { FaPlus } from "react-icons/fa";

const Banner = () => {
    return (
        <div className='container mx-auto p-6 mt-9'>
          <div className="hero bg-base-200 ">
  <div className="hero-content text-center">
    <div className="max-w-md">
      <h2 className="text-2xl font-bold">Friends to keep close in your life</h2>
      <p className="text-gray-500 py-6">
        Your personal shelf of meaningful connections. Browse, tend, and nurture the
        relationships that matter most.
      </p>
      <button className="btn bg-green-900 text-white rounded-md"><FaPlus /> Add a Friend</button>
    </div>
  </div>
</div>
        </div>
    );
};

export default Banner;