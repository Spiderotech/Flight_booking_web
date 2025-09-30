import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Homepage from './Pages/Homepage'
import Flightbookingpage from './Pages/Flightbookingpage'
import FlightSearchlistpage from './Pages/FlightSearchlistpage'
import Hotelbookingpage from './Pages/Hotelbookingpage'
import Hotelsearchlistpage from './Pages/Hotelsearchlistpage'
import Singlehoteldetailpage from './Pages/Singlehoteldetailpage'
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Profilepage from './Pages/Profilepage'
import LoginModal from './Components/Modals/LoginModal'


function App() {
 
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/flights" element={<Flightbookingpage />} />
      <Route path="/hotels" element={<Hotelbookingpage />} />
      <Route path="/flightsearch" element={<FlightSearchlistpage />} />
      <Route path="/hotelsearch" element={<Hotelsearchlistpage />} />
      <Route path="/hoteldetails" element={<Singlehoteldetailpage />} />
      <Route path="/account" element={<Profilepage />} />
    </Routes>
  </BrowserRouter>
  )
}

export default App
