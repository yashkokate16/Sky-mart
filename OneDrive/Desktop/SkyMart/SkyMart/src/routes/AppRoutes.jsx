import React, { Children } from 'react'
import AuthProtected from './AuthProtected'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Mainlayouts from '../layouts/MainLayouts'
import ProtectedDashboard from '../routes/ProtectedDashboard'
import Login from '../components/Login'
import Register from '../components/Register'   
import AuthLayout from '../layouts/AuthLayout'
import MainLayouts from '../layouts/MainLayouts'
import Home from '../pages/Home'
import About from '../pages/About'
import Contact from '../pages/Contact'
import { GetAllProducts } from "../api/ProductApi";
import ProductDetails from '../pages/ProductDetails'
import Cart from '../pages/Cart'




let router = createBrowserRouter([
    {
        path:"/dashboard",
        element : <Mainlayouts />,
        children:[
          {
                index:true,
                loader: async () => {
                    let data = await GetAllProducts()
                    return data
                },
                hydrateFallbackElement: <h1 className='text-3xl font-bold'>Loadingg Element....</h1>,
                element : <Home />
            },
             {
            path: "about",
            element: <About />,
          },
          {
            path: "contact",
            element: <Contact />,
          },
          {
            path: "product/details/:id",
            element: <ProductDetails />
          },
          {
            path: "Cart",
            element: <Cart />,
          },
        ],
            
    },
    {
      path:"/",
      element: <AuthLayout />,
            children:[
                {
                    index:true,
                    element:<Login />
                },
                {
                    path:"/register",
                    element:<Register />
                }
            ]
        
    },
   
])

const AppRoutes = () => {
  return (<RouterProvider router={router} />
  )
}

export default AppRoutes
