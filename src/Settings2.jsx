import React from 'react'
import Feed from "./Feed.jsx"
import Sidebar from './Sidebar.jsx'
import Suggesion from './Suggesion.jsx'

const Settings2 = () => {
  return (
  
      
    <div className='d-flex vh-100 '>
      <div className='w-20'>
       
        <Sidebar/>
      </div>

      <div className='w-50'>
        <Feed/>
      </div>
      <div className='w-30'>
        <Suggesion/>
      </div>
    </div>
   
  )
}

export default Settings2