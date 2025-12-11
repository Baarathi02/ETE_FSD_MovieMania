import React from 'react';

const MovieCard = ({ movie, onView, onEdit, onDelete }) => {
  return (
    <div className="bg-netflix-darkGray rounded-lg overflow-hidden shadow-lg transform transition-all hover:scale-105 hover:shadow-2xl">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={movie.poster_url || 'https://via.placeholder.com/300x450?text=No+Poster'} 
          alt={movie.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute top-2 right-2 bg-netflix-red text-white px-3 py-1 rounded-full font-bold">
          {movie.rating ? Number(movie.rating).toFixed(1) : 'N/A'}
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-xl font-bold text-white mb-2 truncate">{movie.title}</h3>
        <p className="text-netflix-lightGray text-sm mb-2">{movie.genre}</p>
        <p className="text-netflix-gray text-sm mb-4 line-clamp-2">
          {movie.description || 'No description available'}
        </p>
        
        <div className="flex space-x-2">
          <button 
            onClick={() => onView(movie)}
            className="flex-1 bg-white hover:bg-netflix-lightGray text-netflix-black px-3 py-2 rounded text-sm transition-colors"
          >
            View
          </button>
          <button 
            onClick={() => onEdit(movie)}
            className="flex-1 bg-netflix-red hover:bg-red-700 text-white px-3 py-2 rounded text-sm transition-colors"
          >
            Edit
          </button>
          <button 
            onClick={() => onDelete(movie.id)}
            className="bg-red-900 hover:bg-red-800 text-white px-3 py-2 rounded text-sm transition-colors"
          >
            <i className="fas fa-trash"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
