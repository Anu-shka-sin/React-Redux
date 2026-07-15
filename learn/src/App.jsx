import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navbar from './component/Navbar'      // capital N to match Navbar.jsx
import CartPage from './component/Cartpage'   // matches Cartpage.jsx exactly
import AllProducts from './component/AllProducts'
import Footer from './component/Footer'


const App = () => {
  return (
    <div>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/cart" element={<CartPage />} />
          <Route path="/allProducts" element={<AllProducts />} />
        </Routes>
        <Footer />
      </Router>
    </div>
  )
}

export default App