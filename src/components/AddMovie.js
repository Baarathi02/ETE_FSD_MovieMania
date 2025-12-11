import React, { useState, useEffect } from 'react';

const AddMovie = ({ movieToEdit, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    genre: '',
    description: '',
    poster_url: '',
    rating: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (movieToEdit) {
      setFormData({
        title: movieToEdit.title || '',
        genre: movieToEdit.genre || '',
        description: movieToEdit.description || '',
        poster_url: movieToEdit.poster_url || '',
        rating: movieToEdit.rating || ''
      });
    }
  }, [movieToEdit]);

  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.genre.trim()) {
      newErrors.genre = 'Genre is required';
    }

    if (formData.rating && (isNaN(formData.rating) || formData.rating < 0 || formData.rating > 10)) {
      newErrors.rating = 'Rating must be between 0 and 10';
    }

    if (formData.poster_url && !isValidUrl(formData.poster_url)) {
      newErrors.poster_url = 'Please enter a valid URL';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validate()) {
      onSubmit(formData);
      if (!movieToEdit) {
        setFormData({
          title: '',
          genre: '',
          description: '',
          poster_url: '',
          rating: ''
        });
      }
    }
  };

  return (
    <div className="bg-netflix-darkGray rounded-lg p-6 shadow-lg">
      <h2 className="text-3xl font-bold text-white mb-6">
        {movieToEdit ? 'Edit Movie' : 'Add New Movie'}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-netflix-lightGray mb-2">Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className={`w-full px-4 py-3 bg-netflix-black text-white rounded focus:outline-none focus:ring-2 ${
              errors.title ? 'ring-2 ring-red-500' : 'focus:ring-netflix-red'
            }`}
            placeholder="Enter movie title"
          />
          {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
        </div>

        <div>
          <label className="block text-netflix-lightGray mb-2">Genre *</label>
          <input
            type="text"
            name="genre"
            value={formData.genre}
            onChange={handleChange}
            className={`w-full px-4 py-3 bg-netflix-black text-white rounded focus:outline-none focus:ring-2 ${
              errors.genre ? 'ring-2 ring-red-500' : 'focus:ring-netflix-red'
            }`}
            placeholder="Enter genre (e.g., Action, Drama)"
          />
          {errors.genre && <p className="text-red-500 text-sm mt-1">{errors.genre}</p>}
        </div>

        <div>
          <label className="block text-netflix-lightGray mb-2">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            className="w-full px-4 py-3 bg-netflix-black text-white rounded focus:outline-none focus:ring-2 focus:ring-netflix-red"
            placeholder="Enter movie description"
          ></textarea>
        </div>

        <div>
          <label className="block text-netflix-lightGray mb-2">Poster URL</label>
          <input
            type="text"
            name="poster_url"
            value={formData.poster_url}
            onChange={handleChange}
            className={`w-full px-4 py-3 bg-netflix-black text-white rounded focus:outline-none focus:ring-2 ${
              errors.poster_url ? 'ring-2 ring-red-500' : 'focus:ring-netflix-red'
            }`}
            placeholder="Enter poster image URL"
          />
          {errors.poster_url && <p className="text-red-500 text-sm mt-1">{errors.poster_url}</p>}
        </div>

        <div>
          <label className="block text-netflix-lightGray mb-2">Rating (0-10)</label>
          <input
            type="number"
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            step="0.1"
            min="0"
            max="10"
            className={`w-full px-4 py-3 bg-netflix-black text-white rounded focus:outline-none focus:ring-2 ${
              errors.rating ? 'ring-2 ring-red-500' : 'focus:ring-netflix-red'
            }`}
            placeholder="Enter rating"
          />
          {errors.rating && <p className="text-red-500 text-sm mt-1">{errors.rating}</p>}
        </div>

        <div className="flex space-x-4 pt-4">
          <button
            type="submit"
            className="flex-1 bg-netflix-red hover:bg-red-700 text-white px-6 py-3 rounded transition-colors font-bold"
          >
            {movieToEdit ? 'Update Movie' : 'Add Movie'}
          </button>
          
          {movieToEdit && (
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 bg-netflix-gray hover:bg-netflix-lightGray text-white px-6 py-3 rounded transition-colors"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default AddMovie;