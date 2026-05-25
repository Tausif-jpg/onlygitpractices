import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Services from './Pages/Services'
import NotFound from './Pages/NotFound'
import Service from './Pages/Service'
import Contact from './Pages/Contact'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Child1 from './Pages/Child1'
import Child2 from './Pages/Child2'
function App() {
  const Home = React.lazy(() => import('./Pages/Home'))
  const About = React.lazy(() => import('./Pages/About'))
  const Services = React.lazy(() => import('./Pages/Services'))
  return (
    <>
      <Header />
      <React.Suspense fallback={<div>Looooaaaaadiiiiing...........</div>} >
        <Routes>
          <Route path='/' Component={Home} />
          <Route path='/home' Component={Home} children={[<Route path='/home/child1' Component={Child1} />, <Route path='/home/child2' Component={Child2} />]} />
          <Route path='/about' Component={About} />
          <Route path='/contact' Component={Contact} />
          <Route path='/services' Component={Services} />
          <Route path='/service/:id' Component={Service} />
          <Route path='/*' Component={NotFound} />
        </Routes>
      </React.Suspense>
      <Footer />
    </>
  )
}

export default App
