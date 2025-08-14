import React, { useState } from 'react'
const List = (props) => {
    const setarr=props.setarr
    const arrList=props.arrList

function handledel(idx){
    let newList=[...arrList]
    newList.splice(idx,1)
  setarr(newList)
  console.log(newList)
}
  return (
    
      <div className='bg-[#BDB4EA] rounded p-2 flex-grow'>       
         <h2 className='font-medium'>Today's Activity</h2>
          
          {
            arrList.length===0?<p>you haven't added any activity yet</p>:""
          }

          {
            arrList.map((item,index) =>{
                return <div className='flex justify-between mb-2'>
                <p>{index+1} {item.task}</p>
                <button className='bg-red-500 rounded p-1' onClick={()=>handledel(index)}>Delete</button>
                </div>
            })
          }
        </div>

       

    
  )
}

export default List
