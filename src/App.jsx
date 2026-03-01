import React from 'react'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import MenuHighlights from './components/MenuHighlights/MenuHighlights'
import WhyChooseUs from './components/WhyChooseUs/WhyChooseUs'
import Reviews from './components/Reviews/Reviews'
import Location from './components/Location/Location'
import Footer from './components/Footer/Footer'

const App = () => {
  return (
    <div>
      <Hero/>
      <About/>
      <MenuHighlights/>
      <WhyChooseUs/>
      <Reviews/>
      <Location/>
      <Footer/>
    </div>
  )
}

export default App
