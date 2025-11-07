import React from 'react'
import { Button } from '../button'
import { Link } from 'react-router-dom'

import { NavBar } from '..'
function Header() {
  return (
    <React.Fragment>
    <header className='header_wrapper'>
            <div className='logo'>
                <a href="">Nature</a>
            </div>
            <NavBar>
                <Link><Button title={"subscribe"} customClass="btn_border"/></Link>
            </NavBar>
    </header>
    </React.Fragment>
  )
}

export {Header}
