import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import CoffeeDetail from './components/CoffeeDetail';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Order from './pages/Order';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Home page (with login form inside) */}
        <Route path="/" element={<Home />} />

        {/* After login → goes to Menu */}
        <Route path="/menu" element={<Menu />} />
        <Route path="/menu/:id" element={<CoffeeDetail />} />

        {/* Other routes */}
        <Route path="/order" element={<Order />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
