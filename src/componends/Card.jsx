import React from 'react'


const Card = (props) => {
   
  return (
    
<div style={{backgroundColor:props.bgcolor}} className=' p-4 text-center rounded-lg flex-grow'>
<h2>{props.title}</h2>
  <p>{props.subtitle}</p>
</div>

  )
}

export default Card
