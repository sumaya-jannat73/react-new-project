import React from 'react'

export default function About() {
  return (
    <div> <br />
       <div>
      <div className="w-full min-h-screen bg-white flex flex-col lg:flex-row items-center justify-between p-6 lg:p-20">
<div className="lg:w-1/2 flex flex-col space-y-6">
<p className="text-red-500 font-semibold">Our Restaurant</p>
<h1 className="text-4xl lg:text-6xl font-bold text-gray-900">Enjoy Your Eating Time With Chefmaster</h1>
<p className="text-gray-600">It is based on the taste of the meal and promotes your brand with the agency, giving everything from amazing to fascinating styles.</p>

<div className="flex gap-10">
<div className="flex items-start space-x-3">
<div className="p-2 bg-red-100 rounded-full">🍽️</div>
<div>
<h3 className="font-semibold text-lg">Experienced Chefs</h3>
<p className="text-gray-500">Our culinary masters bring you the best dining experience.</p>
</div>
</div>
<div className="flex items-start space-x-3">
<div className="p-2 bg-red-100 rounded-full">🥗</div>
<div>
<h3 className="font-semibold text-lg">Fresh & Organic Foods</h3>
<p className="text-gray-500">We serve food made from fresh and natural ingredients.</p>
</div>
</div>
</div>
<button className="bg-red-500 text-white px-6 py-3 rounded-lg w-max hover:bg-red-600 transition">About Us</button>
</div>


<div className="lg:w-1/2 flex justify-center mt-10 lg:mt-0 relative">
<div className="w-100 h-100 rounded-xl overflow-hidden shadow-lg">
<img src="https://images.unsplash.com/photo-1551782450-a2132b4ba21d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGJ1cmdlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500" alt="Food" className="w-full h-full object-cover" />
</div>
</div>
</div>
    </div>
    </div>
  )
}

