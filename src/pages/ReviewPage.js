import React from 'react';
import { useNavigate } from 'react-router-dom';
import ReviewForm from '../components/ReviewForm';

const ReviewPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <button
            onClick={() => navigate('/')}
            className="text-netflix-lightGray hover:text-white transition-colors"
          >
            <i className="fas fa-arrow-left mr-2"></i>
            Back to Home
          </button>
        </div>

        <ReviewForm />
      </div>
    </div>
  );
};

export default ReviewPage;