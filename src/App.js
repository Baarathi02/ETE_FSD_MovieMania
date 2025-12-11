import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AddMoviePage from './pages/AddMoviePage';
import ReviewPage from './pages/ReviewPage';

function App() {
  return (
    <Router>
      <div className="App min-h-screen bg-netflix-black">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add-movie" element={<AddMoviePage />} />
          <Route path="/reviews" element={<ReviewPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;