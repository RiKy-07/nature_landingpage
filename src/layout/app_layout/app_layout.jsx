import React from 'react'
import { Outlet } from 'react-router-dom'
import about from "../../assets/image/about.jpg"
import { Footer, Header } from '../../components'
function App_layout() {
  return (
    <section>
     <Header/>  
        <main>
            <Outlet/>
        </main>
       <Footer/> 
    </section>
  )
}

export {App_layout}
