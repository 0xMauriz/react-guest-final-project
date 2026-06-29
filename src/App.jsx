import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import "../node_modules/bootstrap/dist/css/bootstrap.min.css"
import "../node_modules/bootstrap/dist/js/bootstrap.bundle.js"
import "./assets/css/Personal-Bootstrap.css"
import DefaultLayout from './layout/DefaultLayout'
import Homepage from './pages/Homepage'
import VideogamesPage from './pages/VideogamesPage'
import VideogamesDetailsPage from './pages/VideogamesDetailsPage'
import AboutUs from './pages/AboutUs.jsx'
import ContactUs from './pages/ContactUs.jsx'

function App() {

  return (

    <BrowserRouter>
      <Routes>
        <Route element={<DefaultLayout />}>
          <Route index element={<Homepage />} />
          <Route path="/videogiochi" element={<VideogamesPage />} />
          <Route path="/videogiochi/:id" element={<VideogamesDetailsPage />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/contact-us" element={<ContactUs />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
