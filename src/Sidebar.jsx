import React, { useState } from 'react'
import instagramTxt from "./assets/Untitled.png"
import { useNavigate } from 'react-router-dom';

const Sidebar = () => {
  const navigate = useNavigate();
  const [change,setChange] = useState();
  function handleclick(){}
  return (
    <div className='act m-3'>   
       <div className='d-flex flex-column gap-3 position-fixed'>
        <img src={instagramTxt} alt="" className='w-50' />
        <div onClick={()=>navigate("/")}><i className="bi bi-house-door"></i>Home</div>
        <div><i className="bi bi-search"></i>Search</div>
        <div><i className="bi bi-compass"></i>Explore</div>
        <div><i className="bi bi-play-btn"></i>Reels</div>
        <div onClick={()=>navigate("/messages")}>  <i className="bi bi-send"></i>Messages</div>
        <div><i className="bi bi-heart"></i>Notifications</div>
        <div><i className="bi bi-plus-square"></i>Create</div>
        <div  onClick={()=>navigate("/profile")}><i className="bi bi-person-circle"></i>Profile</div>
    </div>
    <div className='position-fixed bottom-0   d-flex flex-column gap-3 mb-3'>
        <div><i className="bi bi-threads"></i>Threads</div>
        <div><i className="bi bi-list"></i>More</div>
    </div>
  </div>
  )

}

export default Sidebar