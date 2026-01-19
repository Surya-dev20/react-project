import React from 'react'
import { useState,useEffect } from 'react';
 
const SwitchProfile = () => {
    const [ProfileData,setProfileData] = useState({});
      useEffect(()=>{
    fetch("http://localhost:3000/Profile")
    .then((data)=>data.json())
    .then((data)=>setProfileData(data))
   .catch(error => console.error(error));

  },[])
  return (
    <div className='mt-3'>
        
            
                    
                    <div className="me-2">

                    <div  className='ms-2 me-2'>
                        <div className='d-flex justify-content-between align-items-center'>
                            <div className='d-flex align-items-center'>
                                <img className="dp rounded-circle"src={ProfileData.profilePic} alt="image" />
                                <p className='ms-2 mt-3'>{ProfileData.username}</p>
                            </div>
                            <div>
                                <button className='follow-btn mb-3 ms-3'>Switch</button>
                            </div>
                        </div>
                    </div>
                </div>
               </div>
  )
}

export default SwitchProfile