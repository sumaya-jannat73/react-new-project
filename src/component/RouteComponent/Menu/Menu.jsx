import React, { useEffect, useState } from 'react'
import MenuCard from './MenuCard';



export default function Menu() {
  const[menus, setMenus] = useState([]);
  useEffect(() => {
    fetch("db.json")
      .then((res) => res.json())
      .then(data => setMenus(data))
      
  }, []);

  return (
    <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 p-6 pt-30 ">
    {
      menus.map(menu=> <MenuCard menu={menu}></MenuCard> )
    }
    </div>
  )
}
