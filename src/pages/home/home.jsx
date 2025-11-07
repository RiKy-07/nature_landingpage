import React from 'react'
import {Header, Footer, Card, Green_bar, Button} from "../../components"
import { Outlet } from 'react-router-dom'

function Home() {

  return (
   <div>
        <section className="section1_wrapper">
            <main>
               
            {/* <Outlet/> */}
                <div className="content_container_wrapper">
                    <div>
                        <h1>Nature</h1>
                        <p>Holistic Health</p>
                        <Green_bar/>
                    </div>
                </div>
            </main>
        </section>
        <section className='section2_wrapper'>
            <main>
                <div className='section2_title'>
                    <h2>Latest Articles</h2>
                    <Green_bar/>
                </div>
                <div className='card_container'>
                    <Card/>
                    <Card/>
                    <Card/>
                </div>
            </main>
        </section>
        <section className='section3_wrapper'>
            <div className='about_container image_about_container'></div>
            <div className='about_container about_text_container'>
                <div className='about_text_header'>
                    <p>About</p>
                    <Green_bar/>
                </div>
                <div className='about_text_description'>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt quisquam ipsa facilis placeat beatae facere nostrum blanditiis maiores ad dolor, iure quae! Atque quibusdam recusandae corrupti distinctio tempora optio non?</p>
                </div>
            </div>
        </section>
        <section className='section4_wrapper'>
            <div className='subscribe_container'>
                <div>
                    <div className='subscribe_title'>
                        <h2>Subscribe</h2>
                        <p>Sign-up to out newsletter</p>
                    </div>
                    <div className='form_container'>
                        <form action="">
                            <label htmlFor><input type="email" placeholder='Your email'/></label>
                            <Button title={"Submit"} customClass="btn_border btn_submit"/>
                        </form>
                    </div>
                </div>
            </div>
            
        </section>
   </div>
  )
}

export {Home}