import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Services from './Pages/Services'
import NotFound from './Pages/NotFound'
import Header from './Components/Header'
import Footer from './Components/Footer'
import service from './Pages/service'
function App() {
  return (
    <div>
      <Header />
     <Routes>
      <Route path='/' Component={Home} />
      <Route path='/home' Component={Home} />
      <Route path='/about' Component={About} />
      <Route path='/contact' Component={Contact} />
      <Route path='/services' Component={Services} />
      <Route path='service/:id' Component={service} />
      <Route path='/notfound' Component={NotFound} />
     </Routes>
     <Footer/>
    </div>
  )
}

export default App
