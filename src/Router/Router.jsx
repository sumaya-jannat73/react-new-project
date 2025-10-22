import { createBrowserRouter } from "react-router";
import Layout from "../Layout/Layout";
import Home from "../component/Home/Home";
import Menu from "../component/RouteComponent/Menu/Menu";

import Contact from "../component/RouteComponent/Contact/Contact";
import About from "../component/RouteComponent/About/About";




  export  const router = createBrowserRouter([
  {
    path: "/",
    element:<Layout></Layout>,
    children: [
        { path: "/",
         element: <Home></Home> },
        {
          path:"/menu",
         element: <Menu/>
        },

        {
          path:"/about",
          element: <About/>

        },
        {
          path:"/contact",
          element: <Contact/>
        }
            

    ]
  },

]);




  