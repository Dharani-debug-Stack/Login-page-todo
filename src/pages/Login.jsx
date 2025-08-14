import React, { useState } from 'react'
import { Link } from 'react-router'
import { useNavigate } from 'react-router'

const Login = (props) => {
  const Navigate=useNavigate()
  const [euser,seteuser]=useState("")
  const [epassword,setepassword]=useState("")
  const suser=props.suser
  const [ruser,setruser]=useState(true)
  let  usernotfount=false
  
  function handleuser(evt){
seteuser(evt.target.value)
  }
  function handlepasword(evt){
    setepassword(evt.target.value)
  }
  function showwhat(){
   suser.forEach(function(item){
    if(item.user == euser && item.password == epassword){
      console.log("Login succesfull")
      usernotfount=true
      Navigate("/Landing",{state:{user:euser}})
     
    }
    })

    if(usernotfount===false)
    {
      setruser(false)
    }
  }
  return (
    <div  className='bg-black p-10'>
      <div className='bg-[#EFEFEF] p-10 border rounded-md'>
        <h1 className='text-3xl font-medium'>Hey HI</h1>
        {ruser?  <p>I help your manage your activities after you login :)</p>:<p className='text-red-500'>Plese sign up before login</p>}
       
        <div className='flex flex-col gap-2 my-2'>
            <input onChange={handleuser}  type="text" className='w-52 border-black p-1 bg-transparent border rounded-md' placeholder='UserName' />
             <input onChange={handlepasword} type="number" className='w-52 border-black p-1 bg-transparent border rounded-md' placeholder='Password' />
            
             <button className='bg-[#8272DA] w-24 p-1 rounded-md' onClick={showwhat}>LogIn</button>
             <p>Dont't have an account? <Link to="/Sign" className='underline'>Sign up</Link></p>
        </div>
      </div>
    </div>
  )
}

export default Login
