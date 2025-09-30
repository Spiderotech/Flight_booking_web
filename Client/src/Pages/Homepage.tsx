import React from 'react'
import Header from '../Components/Header'
import FlightSearch from '../Components/Searchcomponent'
import Herocard from '../Components/Herocard'
import Feature from '../Components/Feature'
import Aboutus from '../Components/Aboutus'
import Homepagefaq from '../Components/Homepagefaq'
import Footer from '../Components/Footer'
 
const Homepage = () => {
  return (
    <>
    <Header/>
    <FlightSearch/>
    <Herocard/>
    <Feature/>
    <Aboutus/>
 
    <Homepagefaq/>
    <Footer/>
    
   
    </>
  )
}

export default Homepage
