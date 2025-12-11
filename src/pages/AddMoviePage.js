import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import AddMovie from '../components/AddMovie';

const AddMoviePage = () => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (movieData) => {
    try {
      setSubmitting(true);
      await axios.post('http://localhost:5000/movies', movieData);
      alert('Movie added successfully!');
      navigate('/');
    } catch (err) {
      alert('Failed to add movie. Please check your input and try again.');
      console.error('Error adding movie:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="mb-8">
          <button
            onClick={() => navigate('/')}
            className="text-netflix-lightGray hover:text-white transition-colors"
          >
            <i className="fas fa-arrow-left mr-2"></i>
            Back to Home
          </button>
        </div>

        {submitting ? (
          <div className="text-center py-12">
            <i className="fas fa-spinner fa-spin text-6xl text-netflix-red mb-4"></i>
            <p className="text-netflix-lightGray text-xl">Adding movie...</p>
          </div>
        ) : (
          <AddMovie onSubmit={handleSubmit} />
        )}
      </div>
    </div>
  );
};

export default AddMoviePage;