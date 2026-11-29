import React from 'react'
import { useSelector } from 'react-redux'
import './Header.css'

function Header() {
    const globalState = useSelector(state => state)
    console.log(globalState)
    
    

  return (
    <div className='hader'>
        <h1> OLA ALI</h1>
        <p>Hello {globalState.user.userDate.name}</p>
        {/* <p>Hello {isChanged ? Name : ''}</p> */}
    </div>
  )
}

export default Header