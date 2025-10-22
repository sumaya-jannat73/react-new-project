import React from 'react'
import { Link, Links } from 'react-router'

export default function Navber() {
  return (
    <div >
       
  <nav className="text-white bg-red-500 py-4 shadow-xl fixed w-full z-50">
    <div class="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* logo */}
        <div className="text-3xl font-bold tracking-wide  cursor-pointer">
        Foodify
      </div>

      {/*Menu*/}

      <ul className="flex gap-10 font-bold">
        <li><Link to={"/"}>Home</Link></li>
        <li><Link to={"/menu"}>Menu</Link></li>
        <li><Link to={"/about"}>About</Link></li>
        <li><Link to={"/contact"}>Contact</Link></li>
        
      </ul>

     
{/*
      <!-- CTA Button --> */}
      <button class="hidden md:block bg-[#f83217] border border-white-500 text-white px-6 py-3 rounded-full font-semibold hover:scale-105 transition duration-300">
        Order Now
      </button>

      {/* <!-- Mobile Menu Button --> */}
      <div id="menu-btn" class="md:hidden cursor-pointer">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none"
          viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </div>

    </div>

    {/* <!-- Mobile Dropdown Menu --> */}
    <div id="mobile-menu"
         className="hidden md:hidden bg-[#0f0f0f] text-white px-6 pb-4 space-y-4 text-lg font-medium">
      <a href="#" class="block hover:text-[D4AF37] transition duration-300">Home</a>
      <a href="#" class="block hover:text-[D4AF37] transition duration-300">Menu</a>

      <a href="#" class="block hover:text-[#D4AF37] transition duration-300">About</a>
      <a href="#" class="block hover:text-[#D4AF37] transition duration-300">Contact</a>
      <button class="w-full bg-[#D4AF37] text-black py-2 rounded-full font-semibold hover:scale-105 transition duration-300">
        Order Now
      </button>
    </div>
  </nav>
      
    </div>




  )
}
