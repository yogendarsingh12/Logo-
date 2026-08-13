import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Layout } from './Common/Layout/Layout.jsx'
import Home from './Components/Home/Home.jsx'

import About from './Components/About/About.jsx'
import Contact from './Components/ContectUs/ContextUs.jsx'

const router= createBrowserRouter([
  {
    path:'/',
    element:<Layout/>,
    children:[
      {
        path:'',
        element:<Home/>
      },
      {
        path:"about",
        element:<About/>
      }
      ,
      {
        path:"contect",
        element:<Contact/>
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <RouterProvider router={router}  />
  </StrictMode>,
)
