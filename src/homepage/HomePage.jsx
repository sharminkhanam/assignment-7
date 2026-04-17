import React from 'react';
import Friends from '../components/homepages/Friends';

import Banner from '../components/homepages/banner/Banner';
import Second from '../components/homepages/Second';

const HomePage = () => {
    return (
        <div>
            <Banner/>
          <Second/>
          <Friends/>
        </div>
    );
};

export default HomePage;