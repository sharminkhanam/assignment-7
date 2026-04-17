import React from 'react';
import Friends from '../components/homepages/Friends';
import Stats from '../components/homepages/Stats';
import Banner from '../components/homepages/banner/Banner';

const HomePage = () => {
    return (
        <div>
            <Banner/>
          <Stats/>
          <Friends/>
        </div>
    );
};

export default HomePage;