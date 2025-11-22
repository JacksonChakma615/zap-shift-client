import { createBrowserRouter } from "react-router";
import RootLayout from "../layout/RootLayout";
import { Component } from "react";
import Home from "../pages/Home/Home/Home";
import Coverage from "../pages/Coverage/Coverage";
import AboutUs from "../pages/Home/AboutUs/AboutUs";
import AuthLayout from "../layout/AuthLayout";
import Login from "../pages/AUth/login/Login";
import Registar from "../pages/AUth/login/registar/Registar";
import PrivateRoute from "./PrivateRoute";
import Rider from "../pages/Rider/Rider";
import SentParcel from "../pages/sentParcel/SentParcel";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout ,

    children: [
        
        { index: true,
             path: "/",
         Component: Home
         },
// private raider  
         {
          path:'rider',
          element:<PrivateRoute> <Rider></Rider></PrivateRoute>
         },

         {
          path:'sent_parcel',
          element:<PrivateRoute><SentParcel></SentParcel> </PrivateRoute>,
           loader: ()=>fetch("/serviesCenter.json").then(res=>res.json())
         },

         {
            path:'Coverage',
            Component: Coverage,
            loader: ()=>fetch("/serviesCenter.json").then(res=>res.json())
         },
        
        {
          path: "AboutUs",    
          Component: AboutUs  
        }
  ],
  },

  {
    path:'/',
    Component:AuthLayout,
    children:[
        {
            path:'login',
            Component:Login
        },

        {
            path:"registar",
            Component:Registar
        }
    ]
  }
]);
