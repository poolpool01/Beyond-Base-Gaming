import React from 'react'
import Header from './components/Header/Header'
import Navbar from './components/Navbar/Navbar'
import Hero from './sections/Hero/Hero' 
import Categories from './sections/Categories/Categories'
import Spotlight from './sections/Spotlight/Spotlight'
import OurPopular from './sections/OurPopular/OurPopular'
import TrendingGaming from './sections/TrendingGaming/TrendingGaming'
import BestNews from './sections/BestNews/BestNews'
import Footer from './sections/Footer/Footer'

function App() {
  return (
    <main>
      <Header/>
      <Navbar/>
      <Hero/>
      <Categories/>
      <Spotlight/>
      <OurPopular/>
      <TrendingGaming/>
      <BestNews/>
      <Footer/>
    </main>
  )
}

export default App
