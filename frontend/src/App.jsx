import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import DoctorsPage from './pages/DoctorsPage';
import BookingPage from './pages/BookingPage';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <header className="navbar">
          <h1 className="nav-logo">MedCare Plus</h1>
          <nav className="nav-links">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/doctors" className="nav-link">Doctors</Link>
            <Link to="/booking" className="nav-link">Book Appointment</Link>
          </nav>
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/doctors" element={<DoctorsPage />} />
            <Route path="/booking" element={<BookingPage />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>MedCare Plus Hospital Appointment System</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
