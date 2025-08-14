import React, { useState } from 'react'
import { Link } from 'react-router'
import { useNavigate } from 'react-router'
const Sign = (props) => {
  const navigate=useNavigate()
  const suser=props.suser
  const setuser=props.setuser
  const [euser,seteuser]=useState("")
    const [epassword,setepassword]=useState("")
    function handleuser(evt){
seteuser(evt.target.value)
  }
  function handlepasword(evt){
    setepassword(evt.target.value)
  }
  function handlesign(){
    setuser([...suser,{user:euser,password:epassword}])
    navigate("/")
    
  }
  
  return (
    <div className='bg-black p-10'>
      <div className='bg-[#EFEFEF] p-10 border rounded-md'>
        <h1 className='text-3xl font-medium'>Hey HI</h1>
        <p>I help your manage your activities after you login :)</p>
        <div className='flex flex-col gap-2 my-2'>
            <input onChange={handleuser} type="text" className='w-52 border-black p-1 bg-transparent border rounded-md' placeholder='UserName' />
             <input onChange={handlepasword} type="text" className='w-52 border-black p-1 bg-transparent border rounded-md' placeholder='Password' />
             <input type="text" className='w-52 border-black p-1 bg-transparent border rounded-md' placeholder='Confirm Pasword' />
             <button className='bg-[#8272DA] w-24 p-1 rounded-md' onClick={handlesign}>Sign UP</button>
             <p>Already have an account? <Link to="/" className='underline'>Login</Link></p>
        </div>
      </div>
    </div>
  )
}

export default Sign
