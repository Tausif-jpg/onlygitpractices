import React from 'react'
import { Route, Routes } from 'react-router-dom'
import About from './Pages/About'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Home from './Pages/Home'
import NotFound from './Pages/NotFound'
import Contact from './Pages/Contact'
import Services from './Pages/Services'
import './App.css'


function App() {
  return (
    <>
    <Header />
    <Routes>
      <Route path='/about' Component={About} />
      <Route path='/home' Component={Home} />
      <Route path='/' Component={Home} />
      <Route path='*' Component={NotFound} />
      <Route path='/contact' Component={Contact} />
      <Route path='/service' Component={Services} />
    </Routes>
    <Footer />
    </>
  )
}

export default App
