import React from 'react'
import Todo from './Todo'
import List from './List'
import { useState } from 'react'
const TodoContainer = () => {
      const [arrList,setarr]=useState([
    {
        id:'1',
        task:"Go for Walk"
    },
     {
        id:'2',
        task:"fourfor Walk"
    },
     {
        id:'3',
        task:"three for Walk"
    },
    
])
  return (
    <div>
      <div className='flex gap-5 flex-wrap m-4'>
        <Todo arrList={arrList} setarr={setarr}/>
        
        <List arrList={arrList} setarr={setarr}/>
        </div>
      </div>

   
  )
}

export default TodoContainer
