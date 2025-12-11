import React, { useState, useEffect } from 'react';

const ReviewForm = () => {
  const [formData, setFormData] = useState({
    userName: '',
    email: '',
    movieTitle: '',
    rating: ''
  });

  const [errors, setErrors] = useState({});
  const [location, setLocation] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
        },
        (error) => {
          console.log('Geolocation error:', error);
        }
      );
    }
  }, []);

  const validate = () => {
    const newErrors = {};

    if (!formData.userName.trim()) {
      newErrors.userName = 'Name is required';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.movieTitle.trim()) {
      newErrors.movieTitle = 'Movie title is required';
    }

    if (!formData.rating) {
      newErrors.rating = 'Rating is required';
    } else if (isNaN(formData.rating) || formData.rating < 1 || formData.rating > 10) {
      newErrors.rating = 'Rating must be between 1 and 10';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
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
      const reviewData = {
        ...formData,
        location: location,
        submittedAt: new Date().toISOString()
      };
      
      console.log('Review submitted:', reviewData);
      
      setSubmitted(true);
      
      setTimeout(() => {
        setFormData({
          userName: '',
          email: '',
          movieTitle: '',
          rating: ''
        });
        setSubmitted(false);
      }, 3000);
    }
  };

  return (
    <div className="bg-netflix-darkGray rounded-lg p-6 shadow-lg max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-2">Submit Your Review</h2>
      <p className="text-netflix-lightGray mb-6">Share your thoughts about your favorite movies</p>

      {location && (
        <div className="bg-netflix-black p-4 rounded mb-6 text-sm">
          <p className="text-netflix-lightGray">
            <i className="fas fa-map-marker-alt text-netflix-red mr-2"></i>
            Your location: {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
          </p>
        </div>
      )}

      {submitted && (
        <div className="bg-green-600 text-white p-4 rounded mb-6 animate-pulse">
          <i className="fas fa-check-circle mr-2"></i>
          Review submitted successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-netflix-lightGray mb-2">Your Name *</label>
          <input
            type="text"
            name="userName"
            value={formData.userName}
            onChange={handleChange}
            className={`w-full px-4 py-3 bg-netflix-black text-white rounded focus:outline-none focus:ring-2 ${
              errors.userName ? 'ring-2 ring-red-500' : 'focus:ring-netflix-red'
            }`}
            placeholder="Enter your name"
          />
          {errors.userName && <p className="text-red-500 text-sm mt-1">{errors.userName}</p>}
        </div>

        <div>
          <label className="block text-netflix-lightGray mb-2">Email *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-4 py-3 bg-netflix-black text-white rounded focus:outline-none focus:ring-2 ${
              errors.email ? 'ring-2 ring-red-500' : 'focus:ring-netflix-red'
            }`}
            placeholder="your.email@example.com"
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>

        <div>
          <label className="block text-netflix-lightGray mb-2">Movie Title *</label>
          <input
            type="text"
            name="movieTitle"
            value={formData.movieTitle}
            onChange={handleChange}
            className={`w-full px-4 py-3 bg-netflix-black text-white rounded focus:outline-none focus:ring-2 ${
              errors.movieTitle ? 'ring-2 ring-red-500' : 'focus:ring-netflix-red'
            }`}
            placeholder="Which movie are you reviewing?"
          />
          {errors.movieTitle && <p className="text-red-500 text-sm mt-1">{errors.movieTitle}</p>}
        </div>

        <div>
          <label className="block text-netflix-lightGray mb-2">Rating (1-10) *</label>
          <input
            type="number"
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            min="1"
            max="10"
            className={`w-full px-4 py-3 bg-netflix-black text-white rounded focus:outline-none focus:ring-2 ${
              errors.rating ? 'ring-2 ring-red-500' : 'focus:ring-netflix-red'
            }`}
            placeholder="Rate from 1 to 10"
          />
          {errors.rating && <p className="text-red-500 text-sm mt-1">{errors.rating}</p>}
        </div>

        <button
          type="submit"
          className="w-full bg-netflix-red hover:bg-red-700 text-white px-6 py-3 rounded transition-colors font-bold text-lg"
        >
          <i className="fas fa-paper-plane mr-2"></i>
          Submit Review
        </button>
      </form>
    </div>
  );
};

export default ReviewForm;