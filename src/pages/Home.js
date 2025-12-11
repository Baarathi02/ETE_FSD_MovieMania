import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Hero from '../components/Hero';
import MovieList from '../components/MovieList';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingMovie, setEditingMovie] = useState(null);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/movies');
      setMovies(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch movies. Please make sure the backend server is running.');
      console.error('Error fetching movies:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this movie?')) {
      try {
        await axios.delete(`http://localhost:5000/movies/${id}`);
        setMovies(movies.filter(movie => movie.id !== id));
      } catch (err) {
        alert('Failed to delete movie');
        console.error('Error deleting movie:', err);
      }
    }
  };

  const handleEdit = (movie) => {
    setEditingMovie(movie);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdate = async (updatedMovie) => {
    try {
      const response = await axios.put(
        `http://localhost:5000/movies/${editingMovie.id}`,
        updatedMovie
      );
      setMovies(movies.map(m => m.id === editingMovie.id ? response.data : m));
      setEditingMovie(null);
      alert('Movie updated successfully!');
    } catch (err) {
      alert('Failed to update movie');
      console.error('Error updating movie:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <i className="fas fa-spinner fa-spin text-6xl text-netflix-red mb-4"></i>
          <p className="text-netflix-lightGray text-xl">Loading movies...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <i className="fas fa-exclamation-triangle text-6xl text-netflix-red mb-4"></i>
          <p className="text-netflix-lightGray text-xl">{error}</p>
          <button 
            onClick={fetchMovies}
            className="mt-4 bg-netflix-red hover:bg-red-700 text-white px-6 py-2 rounded"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Hero />
      
      {editingMovie && (
        <div className="container mx-auto px-4 py-8">
          <div className="bg-yellow-900 text-white p-4 rounded-lg mb-4">
            <p className="text-center">
              <i className="fas fa-edit mr-2"></i>
              Editing: {editingMovie.title}
            </p>
          </div>
          <AddMovie
            movieToEdit={editingMovie}
            onSubmit={handleUpdate}
            onCancel={() => setEditingMovie(null)}
          />
        </div>
      )}
      
      <MovieList
        movies={movies}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onUpdate={fetchMovies}
      />
    </div>
  );
};

// Import AddMovie component here
import AddMovie from '../components/AddMovie';

export default Home;