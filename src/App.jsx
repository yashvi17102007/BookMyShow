import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './Pages/Home'
import './App.css'
import Search from './Pages/SearchPage'
import SignIn from './Pages/SignIn'
import Contact from './Pages/Contact'
const App = () => {
  return (
    <div>
    
      <Routes>
        <Route path="/" element={<SignIn />} />
       <Route path="/home" element={<Home />} />
       <Route path="/search" element={<Search />}/>
      <Route path='/contact' element={<Contact/>}/>

       </Routes>
    </div>
  )
}

export default App