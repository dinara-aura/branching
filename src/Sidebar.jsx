import React from "react";
import "./App.css"


const Sidebar = () => {

  return (<div className="sedibar" >
    <div><img className="image" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIYNuze4qguZI9hWfJdVrgcvDaNCs3xuaT5g&s"/></div>
<h1>Sidebar</h1>
<p>Bu mening sidebarim</p><br/>

<p>Nima uchun biz undan foydalanamiz?
O'quvchi sahifaning tuzilishiga qarab. </p><br/>
<ul>
  <li>Men haqimda ko'proq...</li>
  <li>Bog'lanish...</li>
  <li>Telefon raqami: +998...</li>
</ul>
  </div>
  );
}


export default Sidebar;