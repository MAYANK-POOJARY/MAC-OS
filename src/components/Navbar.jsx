import React from 'react'
import './navbar.scss'
import DateTime from './DateTime'

const Navbar = () => {
  return (
    <nav>
      <div className="left">
        <div className="nav-icon">
            <img src="\navbar-icons\apple.svg" alt="" />
        </div>
        <div className="nav-item">
            <p>Mayank Poojary</p>
        </div>
        <div className="nav-item">
            <p>File</p>
        </div>
        <div className="nav-item">
            <p>Windows</p>
        </div>
        <div className="nav-item">
            <p>Terminal</p>
        </div>
      </div>
      <div className="right">
        <div className="nav-icon">
            <img src="\navbar-icons\wifi.svg" alt="" />
        </div>
        <div className="nav-item">
            <DateTime />
        </div>
      </div>
    </nav>
  )
}

export default Navbar
