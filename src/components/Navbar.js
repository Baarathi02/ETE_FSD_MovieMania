import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-netflix-black fixed w-full top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-netflix-red text-3xl font-bold hover:scale-110 transition-transform">
          MOVIEMANIA
        </Link>
        
        <div className="flex space-x-6">
          <Link 
            to="/" 
            className="text-white hover:text-netflix-red transition-colors flex items-center space-x-2"
          >
            <i className="fas fa-home"></i>
            <span className="hidden sm:inline">Home</span>
          </Link>
          
          <Link 
            to="/add-movie" 
            className="text-white hover:text-netflix-red transition-colors flex items-center space-x-2"
          >
            <i className="fas fa-plus-circle"></i>
            <span className="hidden sm:inline">Add Movie</span>
          </Link>
          
          <Link 
            to="/reviews" 
            className="text-white hover:text-netflix-red transition-colors flex items-center space-x-2"
          >
            <i className="fas fa-star"></i>
            <span className="hidden sm:inline">Reviews</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;