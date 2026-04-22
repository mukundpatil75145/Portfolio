
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import React from 'react'
import All_Links from './All_Links'
import Home from './Home'
import About from './About'
import Skills from './Skills'
import Projects from './Projects'
import Contact from './Contact'

function Rot() {
  return (
    <div>
      <BrowserRouter>
        <All_Links/>
        <Routes>
          
          <Route path='/home' element={<Home/>} />
          <Route path='/about' element={<About/>} />
          <Route path='/skills' element={<Skills/>}></Route>
          <Route path='/Projects' element={<Projects/>}></Route>
          <Route path='/contact' element={<Contact/>}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default Rot
