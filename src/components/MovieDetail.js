import React from 'react';

const MovieDetail = ({ movie, onClose, onEdit, onDelete }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-netflix-darkGray rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white text-2xl hover:text-netflix-red transition-colors z-10"
          >
            <i className="fas fa-times"></i>
          </button>

          <div className="grid md:grid-cols-2 gap-6 p-6">
            <div>
              <img
                src={movie.poster_url || 'https://via.placeholder.com/300x450?text=No+Poster'}
                alt={movie.title}
                className="w-full rounded-lg shadow-lg"
              />
            </div>

            <div className="flex flex-col justify-center">
              <h2 className="text-4xl font-bold text-white mb-4">{movie.title}</h2>
              
              <div className="flex items-center space-x-4 mb-4">
                <span className="bg-netflix-red text-white px-4 py-2 rounded-full font-bold text-xl">
                  {movie.rating ? movie.rating.toFixed(1) : 'N/A'}
                </span>
                <span className="text-netflix-lightGray text-lg">{movie.genre}</span>
              </div>

              <p className="text-netflix-lightGray text-lg mb-6 leading-relaxed">
                {movie.description || 'No description available'}
              </p>

              <div className="flex space-x-4">
                <button
                  onClick={() => {
                    onEdit(movie);
                    onClose();
                  }}
                  className="flex-1 bg-netflix-red hover:bg-red-700 text-white px-6 py-3 rounded transition-colors"
                >
                  <i className="fas fa-edit mr-2"></i>
                  Edit Movie
                </button>
                <button
                  onClick={() => {
                    if (window.confirm('Are you sure you want to delete this movie?')) {
                      onDelete(movie.id);
                      onClose();
                    }
                  }}
                  className="bg-red-900 hover:bg-red-800 text-white px-6 py-3 rounded transition-colors"
                >
                  <i className="fas fa-trash mr-2"></i>
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;