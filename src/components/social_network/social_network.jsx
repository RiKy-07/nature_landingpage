import React from 'react'
import { FaDiscord, FaTwitter, FaFacebookF, FaWhatsapp, FaInstagram } from "react-icons/fa6";
import { Link } from 'react-router-dom'

function Social_network() {
  return (
    <React.Fragment>
    <div className='social_network'>
        <ul className='social_network_lists'>
            <li><Link to={"https://discord.com/"}><FaDiscord className='social_network_icon'/></Link></li>
            <li><Link to={"https://x.com/"}><FaTwitter className='social_network_icon' /></Link></li>
            <li><Link to={"https://www.facebook.com/"}><FaFacebookF className='social_network_icon'/></Link></li>
            <li><Link to={"https://www.whatsapp.com/"}><FaWhatsapp className='social_network_icon'/></Link></li>
            <li><Link to={"https://www.instagram.com/"}><FaInstagram className='social_network_icon'/></Link></li>
        </ul>
    </div>
    </React.Fragment>
  )
}

export {Social_network}
