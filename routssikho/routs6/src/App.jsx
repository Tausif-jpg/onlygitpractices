import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Service from './Pages/Service'
import Services from './Pages/Services'
import NotFound from './Pages/NotFound'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Child1 from './Pages/Child1'
import Child2 from './Pages/Child2'
function App() {
const Home=React.lazy(()=>import('./Pages/Home'))
const About=React.lazy(()=>import('./Pages/About'))
const Services=React.lazy(()=>import('./Pages/Services'))
const Service=React.lazy(()=>import('./Pages/Service'))
  return (
    <>

    <Header />
    <React.Suspense fallback={<div>loading.......</div>}>
      <Routes>        
        <Route path='/' Component={Home} />
        <Route path='/home' Component={Home} 
        children={[
        <Route path='/home/child1' Component={Child1} />,
        <Route path='/home/child2' Component={Child2} />
        ]}/>
        <Route path='/about' Component={About} />
        <Route path='/contact' Component={Contact} />
        <Route path='/services' Component={Services} />
        <Route path='/*' Component={NotFound} />
        <Route path='/service/:id' Component={Service} />
        </Routes>
        </React.Suspense>
        <Footer />
        
    </>
  )
}

export default App
