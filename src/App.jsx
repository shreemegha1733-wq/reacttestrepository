import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Product from './components/Product'
import Movies from './components/Movies'
import { BrowserRouter, Routes, Route } from 'react-router-dom'


function App() {
  return (

    <>
      <Navbar />
      <Routes>
        <Route index element={<Home />} />
        <Route path="/products" element={<Product />} />
        <Route path="/movies" element={<Movies />} />
      </Routes>
    </>
  );
}

export default App
