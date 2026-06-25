import React from 'react'
import logo from "../../public/brand_logo.png"

function Navigation() {
  return (
    <div className='header container'>
      <nav>
        <div  className='logo'>
          <img src={logo} alt='logo' />
        </div>

        <ul>
          <li>Menu</li>
          <li>Location</li>
          <li>About</li>
          <li>Contact us</li>
        </ul>

        <button>login</button>

      </nav>
    </div>
  )
}

export default Navigation
