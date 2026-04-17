import React from 'react';
import Navbar from '../components/shared/navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../components/shared/footer/Footer';
import Friends from '../components/homepages/Friends';
import { ToastContainer } from 'react-toastify';
import NotFoundPage from '../notfoundpage/NotFoundPage';

const MainLayout = () => {
    return (
        <div>
            <Navbar/>
            <Outlet/>
            <Footer/>
             <ToastContainer />
          
        </div>
    );
};

export default MainLayout;