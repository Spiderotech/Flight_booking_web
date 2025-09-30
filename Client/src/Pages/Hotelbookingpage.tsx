import React from 'react'
import Header from '../Components/Header'
import Flightpagefaq from '../Components/Flightpagefaq'
import Footer from '../Components/Footer'
import HotelSearchForm from '../Components/Hotelsearchcomponent'
import Flightpagefeature from '../Components/Flightpagefeature'
import HotelsList from '../Components/Hoteldealfromregion'


const Hotelbookingpage = () => {
    return (
        <>
            <Header />
            <HotelSearchForm />
            <Flightpagefeature/>
            <HotelsList/>
            <Flightpagefaq />
            <Footer />

        </>
    )
}

export default Hotelbookingpage
