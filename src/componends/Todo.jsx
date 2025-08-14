import React, { useState } from 'react'

const Todo = (props) => {
   const setarr=props.setarr
    const arrList=props.arrList

    const [newArr,setNewArr]=useState("")
     function handlechange(evt){
      setNewArr(evt.target.value)
     }
     function handleAdd()
     {
      setarr ([...arrList,{id:arrList.length+1,task:newArr}])
     }

  return (
    <div>
      <div className='flex flex-col gap-2'>
          <h1>Manage Activities</h1>
          <div>
            <input value={newArr} onChange={handlechange} type="text" placeholder='Next Activity?' className='border border-black p-1' />
            <button onClick={handleAdd} className='bg-black text-white p-1 border-black border '>Add</button>
          </div>
        </div>
    </div>
  )
}

export default Todo
