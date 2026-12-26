import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Layout from '../app/layout/layout'
import Home from '../shared/ui/pages/Home'
import About from '../shared/ui/pages/About'
import AllCourse from '../shared/ui/pages/AllCourse'

const AppRoute = () => {


    const router=createBrowserRouter([
        {
          path:"/",
          element:<Layout/>,
          children:[
            {
              path:"/",
              element:<Home/>
            },{
              path:"about",
              element:<About/>
            },{
              path:"course",
              element:<AllCourse/>
            }
          ]
        }
      
    ])
  return <RouterProvider router={router}/>
}

export default AppRoute
