import React from 'react'

const Header = (props) => {
  return (
    <div>
      <h1 className='font-bold'>Hello {props.data}</h1>
      <p>I help you manage your activity:)</p>
    </div>
  )
}

export default Header
