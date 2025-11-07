import React from 'react'
import { FaDiscord, FaTwitter, FaFacebookF, FaWhatsapp, FaInstagram } from "react-icons/fa6";
import { Link } from 'react-router-dom'
import { Button, NavBar} from '../../components';
import { Social_network } from '../social_network/social_network';

function Footer() {
  return (
    <React.Fragment>
      <div className='footer_wrapper'>
        <footer>
            <Social_network/>
            <NavBar> 
              <Link><Button title={"subscribe"}/></Link>
            </NavBar>
        </footer>
      </div>
    </React.Fragment>
  )
}

export {Footer}
