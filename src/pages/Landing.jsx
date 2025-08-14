import React from 'react'
import Header from '../componends/Header'
import Card from '../componends/Card'
import TodoContainer from '../componends/TodoContainer'
import { useLocation } from 'react-router'

const  Landing = () => {
    const data = useLocation()
    
   
  return (
    <div>
       <div className="bg-black p-16">
      <div className='bg-white p-4' >
             <Header data={data.state.user}/>
             <div className='flex justify-between gap-4 mt-4 flex-wrap'>
             <Card bgcolor={"#8272DA"}  title={"23"} subtitle={"chennai"}/>
             <Card bgcolor={"#CCFFCC"}  title={"20 December"} subtitle={"14.08.34"}/>
             <Card bgcolor={"#FF0000"}  title={"Build Using"} subtitle={"React"}/>
             </div>
             <TodoContainer/>
             
      </div>
    </div>

    </div>
  )
}

export default Landing