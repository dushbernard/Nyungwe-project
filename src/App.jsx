{/*navigation*/}
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';

function App() {
  return (
    <Router>
      <nav style={{ display: 'flex', gap: '2rem', padding: '1rem', background: '#e0f7fa', marginBottom: '2rem' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#00796b', fontWeight: 'bold' }}>Home</Link>
        <Link to="/about" style={{ textDecoration: 'none', color: '#00796b', fontWeight: 'bold' }}>About</Link>
        <Link to="/contact" style={{ textDecoration: 'none', color: '#00796b', fontWeight: 'bold' }}>Contact</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;