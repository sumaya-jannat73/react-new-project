 import React from 'react'
import Navber from '../component/Navber/Navber'

import { Outlet } from 'react-router'
import Footer from '../Footer/Footer'
 
 export default function Layout() {
   return (
     <div>
        <Navber/>
       <Outlet/>
       <Footer/>
     </div>
   )
 }
 