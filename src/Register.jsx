import React, {  useState } from 'react'
import { useRef } from 'react';
import axios from "axios";
import { useNavigate } from 'react-router-dom';

const Register = () => {

  const navigate = useNavigate();
    const nameRef = useRef("");
    const emailRef = useRef("");
    const passwordRef =useRef("");
    const confirmRef =useRef("");

 const [error, setError] = useState("");

   async function  handleChange(e){
    e.preventDefault();
    
const nameValue = nameRef.current.value;
  const emailValue = emailRef.current.value;
  const passwordValue = passwordRef.current.value;
  const confirmValue = confirmRef.current.value;
 
     if (!nameValue) return setError("Enter a valid name");
  if (!emailValue) return setError("Enter a valid email");
  if (!passwordValue) return setError("Enter a valid password");
  if (!confirmValue) return setError("Confirm password cannot be empty");
  if (passwordValue !== confirmValue)
    return setError("Passwords do not match");
      setError("");
       const user = {
      username :nameValue,
      Email:emailValue,
      password:passwordValue
    };
   
    try {
      const res = await axios.post(
        "http://localhost:3000/users",
        user
      );
      console.log("User saved:", res.data);
    } catch (err) {
      console.error(err);
    }

    navigate("/login")

   }
 
  return (
    <form className=' ch d-flex flex-column justify-content-center align-items-center'>
        <div className='d-flex gap-2 align-items-center'>
            <p>username</p>
            <input type="text" name="" id="" ref={nameRef} className='cinp'/>
        </div>
      
          <div className='d-flex gap-2 align-items-center'>
            <p>email  id </p>
            <input ref={emailRef}type="text" name="" id="" className='cinp'/>
        </div>
        <div className='d-flex gap-2 align-items-center'>
            <p>Password</p>
            <input ref={passwordRef} className="cinp" type="text" />
        </div>
           <div className='d-flex gap-2 align-items-center'>
            <p>confirm <br />Password</p>
            <input ref={confirmRef} className="cinp" type="text" />

            
        </div>
        <button onClick={handleChange}className='rounded bg-primary'>Login</button>
          <div>{error}</div>
    </form>

  )
}

export default Register