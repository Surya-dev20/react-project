import React from 'react'
import { useNavigate } from 'react-router-dom';

const SmallNavbar = () => {
    const navigate = useNavigate();
  return (
    <div className=''>
       
         <div className='d-flex flex-column gap-3 position-fixed'>
                <i class="bm bi-instagram"></i>
                <div onClick={()=>navigate("/")}><i className="bm bi-house-door"></i></div>
                <div><i className="bm bi-search"></i></div>
                <div><i className="bm bi-compass"></i></div>
                <div><i className="bm bi-play-btn"></i></div>
                <div onClick={()=>navigate("/messages")}>  <i className="bm bi-send"></i></div>
                <div><i className="bm bi-heart"></i></div>
                <div><i className="bm bi-plus-square"></i></div>
                <div  onClick={()=>navigate("/profile")}><i className="bm bi-person-circle"></i></div>
            </div>
            <div className='position-fixed bottom-0   d-flex flex-column gap-3 mb-3'>
                <div><i className="bm bi-threads"></i></div>
                <div><i className="bm bi-list"></i></div>
            </div>
    </div>
  )
}

export default SmallNavbar