import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import { Layout } from './Common/Layout/Layout.jsx'
import Home from './Components/Home/Home.jsx'

import About from './Components/About/About.jsx'
import Contact from './Components/ContectUs/ContextUs.jsx'
import { User } from './Components/User/User.jsx'
import { Github } from './Components/Github/Github.jsx'

// const router= createBrowserRouter([
//   {
//     path:'/',
//     element:<Layout/>,
//     children:[
//       {
//         path:'',
//         element:<Home/>
//       },
//       {
//         path:"about",
//         element:<About/>
//       }
//       ,
//       {
//         path:"contect",
//         element:<Contact/>
//       }
//     ]
//   }
// ])  it was first way to define routers in in react


const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout/>} >
      <Route path='' element={<Home/>}> </Route>
      <Route path='about' element={<About/>}> </Route>
      <Route path='contect' element={<Contact/>}> </Route>
      <Route path='user/:id' element={<User/>}> </Route>
      <Route path='github' element={<Github/>}> </Route>

    </Route>,
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <RouterProvider router={router} />
  </StrictMode>,
)
