import React from 'react'
import Header from '../Components/Header'
import SearchInflightpage from '../Components/SearchInflightpage'
import Flightpagefaq from '../Components/Flightpagefaq'
import Footer from '../Components/Footer'

import Flightpagefeature from '../Components/Flightpagefeature'
import FlightDeals from '../Components/Flightdealfromregion'

function Flightbookingpage() {
  return (
    <>
     <Header/>
     <SearchInflightpage/>
     <Flightpagefeature/>
     <FlightDeals/>
    <Flightpagefaq/>
    <Footer/>
    
    </>
  )
}

export default Flightbookingpage
