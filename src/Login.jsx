import React from 'react'
import { useRef } from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
const Login = () => {
  const navigate = useNavigate();
  const NameRef = useRef("");
  const PasswordRef = useRef("");
  const [userData,setUserData] = useState([]);
  useEffect(()=>{
    fetch("http://localhost:3000/users")
    .then((data)=> data.json())
    .then((data)=>setUserData(data))

  },[])
  function handleclick(){
    const NameValue = NameRef.current.value;
    const PassValue = PasswordRef.current.value;
    const user = userData.find((item)=> item.username === NameValue? item.password === PassValue? navigate("/") && console.log("success"): console.log("incorrect password") : console.log("user not found") )

  }
  
  return (
    <form className=' ch d-flex flex-column justify-content-center align-items-center'>
        <div className='d-flex gap-2 align-items-center'>
            <p>username</p>
            <input type="text" name="" id="" ref={NameRef} className='cinp'/>
        </div>
        <div className='d-flex gap-2 align-items-center'>
            <p>Password</p>
            <input className="cinp" type="text" ref={PasswordRef} />
        </div>
        <button className='rounded bg-primary' onClick={handleclick}>Login</button>
    </form>
  )
}

export default Login