import React from 'react'
import './SideBar.css'
import { useSelector } from 'react-redux';

function SideBar() {
    const globalState = useSelector(state => state)
    console.log(globalState)
    

  return (
    <div className='sidebar'>
        <ul>
            <li><a href='#'> Home </a></li>
            <li><a href='#'> About </a></li>
            <li><a href='#'> Contact </a></li>
            <li><a href='#'> Blog </a></li>
            <li><a href='#'> Hello {globalState.user.userDate.name} </a></li>
            {/* <li><a href='#'> Hello {isChanged ? Name : ''} </a></li> */}

        </ul>
    </div>
  )
}

export default SideBar