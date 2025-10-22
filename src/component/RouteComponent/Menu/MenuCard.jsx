 import React from 'react'
 
 export default function MenuCard({menu}) {
   return (
     <div>
       <div className="card bg-base-100 w-96 shadow-sm  ">
  <figure>
    <img
      src={menu.img}
      alt="food" />
  </figure>
  <div className='p-7'>
    
    <h2 className="mt-4 font-bold text-xl py-2 ">{menu.foodName}</h2>
    <p className='text-gray-500 font-bold' >{menu.title}</p>
    <p>{menu.subTitle}</p>
    <p className='font-bold'>{menu.category}</p>
  </div>
   
</div>
     </div>
   )
 }
 