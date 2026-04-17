
import { createBrowserRouter } from "react-router";
import MainLayout from "../../layout/MainLayout";
import HomePage from "../../homepage/HomePage";
import Friends from "../homepages/Friends";
import Stats from "../homepages/Stats";
import FriendDetails from "../../pages/friendDetails/FriendDetails";
import TimeLine from "../../stated/TimeLine";
import Charts from "../../pages/charts/Stats";
import NotFoundPage from "../../notfoundpage/NotFoundPage";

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
        path : '/stats',
        Component : Stats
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