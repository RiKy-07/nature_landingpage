import React from 'react'
import { Link } from 'react-router-dom'
import {Button} from '../button'

function NavBar({children}) {
  return (
    <React.Fragment>
        <div className='nav_bar'>
            <ul>
                <li><Link to={"./about"}>About</Link></li>
                <li><Link to={"./articles"}>Articles</Link></li>
                <li> {children}</li>
            </ul>
        </div>
    </React.Fragment>
  )
}

export {NavBar}
