import React from 'react'
import Navbar from './Navbar'
import Notes from './Notes'
import Home from './Home'
import Signup from './Signup'
import Login from './login'
import './App.css'
import Tutorials from './Tutorials'
import Contact from './Contact'
import About from './About'

import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tutorials" element={<Tutorials />} />
        <Route path="/contact" element={<Contact />} />
        <Route path ='/signup' element = {<Signup/>} />
        <Route path = '/notes' element={<Notes/>} />
        <Route path = '/login' element ={<Login/>} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  )
}

export default App;
