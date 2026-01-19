import React from 'react'
import Sidebar from './Sidebar'
import Profile from './Sidebar/Profile'
const Setting = () => {
  return (
    <div className='d-flex vh-100 '>
      <div className='w-20'>
       
        <Sidebar/>
      </div>

      <div className='w-80
      '>
        <Profile/>
      </div>

    </div>
  )
}

export default Setting