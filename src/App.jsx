import React from 'react'
import Settings2 from './Settings2.jsx'
import Setting from './Setting.jsx'
import {Route,Routes} from "react-router-dom"
import Messages from './Sidebar/Messages.jsx'
import OtherProfile from './OtherProfile.jsx'
import Suggesion from './Suggesion.jsx'
import Login from './Login.jsx'
import Register from './Register.jsx'

const App = () => {
  return (<div className='bg-color'>
  <Routes>
    <Route path='/' element={<Settings2/>}/>
    <Route path='/profile' element={<Setting/>}/>
    <Route path='/messages' element={<Messages/>}/>
    
    <Route path='/profile/:username' element={<OtherProfile/>}/>
    <Route path='/Register' element={<Register/>}/>
     <Route path='/login' element={<Login/>}/>
  </Routes>


  </div>

  )
}

export default App