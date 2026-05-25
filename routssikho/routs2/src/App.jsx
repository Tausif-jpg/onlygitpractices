import React from 'react'
import { Route, Routes } from 'react-router-dom'
import About from './Pages/About'
import Home from './Pages/Home'
import Coontact from './Pages/Coontact'
import NotFound from './Pages/NotFound'
import Services from './Pages/Services'
import Header from './Component/Header'
import Footer from './Component/Footer'
import Service from './Pages/Service'

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path='/about' Component={About}/>
        <Route path='/' Component={Home} />
        <Route path='/home' Component={Home} />
        <Route path='/contact' Component={Coontact} />
        <Route path='*' Component={NotFound} />
        <Route path='/services' Component={Services} />
        <Route path='/service/:id' Component={Service} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
