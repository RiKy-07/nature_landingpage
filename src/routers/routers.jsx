import {BrowserRouter, Route, Routes} from "react-router-dom"
import {Home, About, Articles} from "../pages"
import React from 'react'
import { App_layout } from "../layout";

function Routers() {
  return (
   <BrowserRouter>
   <Routes>
    <Route element={<App_layout/>} >
 <Route 
    path="/"
    element = {<Home/>}
    />
    <Route 
    path="/about"
    element = {<About/>}
    />
    <Route 
    path="/articles"
    element = {<Articles/>}
    />
    </Route>
   
   </Routes>
   </BrowserRouter>
  )
}

export {Routers};
