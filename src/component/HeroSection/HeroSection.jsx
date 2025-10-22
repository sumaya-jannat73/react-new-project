import React from 'react'

export default function HeroSection() {
  return (

     <div >
<div
      className="h-screen bg-cover bg-center relative"
      style={{ backgroundImage: "url('https://c4.wallpaperflare.com/wallpaper/798/279/820/girl-creative-fire-cook-wallpaper-preview.jpg')"  }}> 
       <section class="text-black min-h-screen flex items-center pt-24">         <div class="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          {/* <!-- Text Section --> */}
           <div>
            <h1 class="text-5xl md:text-6xl font-bold leading-tight text-white">Experience <span class="text-[#f83217]">Luxury</span> in Every Bite</h1>
             <p class="mt-6 text-lg text-white">
         Discover premium dishes crafted by top chefs with a touch of elegance & unforgettable taste.
       </p>

       <div class="mt-8 flex space-x-4">
         <button class="bg-[#f83217] text-white font-semibold px-6 py-3 rounded-full hover:scale-110 transition duration-300">
           Order Now
         </button>
         <button class="border border-red-400 text-white font-semibold px-6 py-3 rounded-full hover:bg-red-500 hover:text-black transition duration-300">
           Explore Menu
         </button>
       </div>     </div>
   

   </div>
 </section>
</div>

</div>



  )
}
