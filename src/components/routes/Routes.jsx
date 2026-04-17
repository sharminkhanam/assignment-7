
import { createBrowserRouter } from "react-router";
import MainLayout from "../../layout/MainLayout";
import HomePage from "../../homepage/HomePage";
import Friends from "../homepages/Friends";

import FriendDetails from "../../pages/friendDetails/FriendDetails";
import TimeLine from "../../stated/TimeLine";

import NotFoundPage from "../../notfoundpage/NotFoundPage";
import Stats from "../../pages/charts/Stats";

 export const router = createBrowserRouter([
  {
   path : '/',
   Component : MainLayout,
   children : [
    {
        index : true,
        Component : HomePage
    },
    {
        path : '/friends',
        Component : Friends
    },
    {
        path : '/friends/:id',
        Component : FriendDetails
    },
  
  
    {
        path : '/timeline',
        Component : TimeLine
    },
    {
        path : '/charts',
        Component : Stats
    },
   
    
    
   
   ],
   errorElement : <NotFoundPage/>
  },
]);