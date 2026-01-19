import React from 'react'
import Sidebar from './Sidebar'
import Profile2 from './Profile2'

const OtherProfile = () => {
  return (
    <div>
            <div className='d-flex vh-100 '>
      <div className='w-20'>
       
        <Sidebar/>
      </div>

      <div className='w-80'>
        <Profile2/>
      </div>

    </div>
    </div>
  )
}

export default OtherProfile