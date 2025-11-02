import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchAllReviews } from '../services/api';
import { auth } from '../firebase';

export default function AllReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const user = auth.currentUser;

  async function loadAllReviews() {
    setLoading(true);
    setError('');
    
    try {
      console.log('📚 Loading all reviews...');
      const allReviews = await fetchAllReviews();
      setReviews(allReviews);
      
      if (allReviews.length === 0) {
        setError('No reviews found in the system.');
      }
    } catch (error) {
      console.error('Error loading all reviews:', error);
      setError(`Failed to load reviews: ${error.message}`);
      setReviews([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAllReviews();
  }, []);

  const formatDate = (timestamp) => {
    if (!timestamp) return 'Unknown date';
    
    if (timestamp.seconds) {
      return new Date(timestamp.seconds * 1000).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } else {
      return new Date(timestamp).toLocaleDateString();
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>All Reviews</h2>
        <button 
          className="btn btn-outline-primary"
          onClick={loadAllReviews}
          disabled={loading}
        >
          {loading ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      <p className="text-muted mb-4">
        Read what other people are saying about restaurants. {user && 'You can only edit or delete your own reviews.'}
      </p>

      {error && (
        <div className="alert alert-warning">
          {error}
        </div>
      )}

      {loading && (
        <div className="text-center py-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading reviews...</p>
        </div>
      )}

      <div className="row">
        {reviews.map((review) => (
          <div className="col-md-6 col-lg-4 mb-4" key={review.id}>
            <div className="card h-100">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <h6 className="card-title text-primary mb-0">
                    {review.restaurantName}
                  </h6>
                  <span className="badge bg-warning text-dark">
                    {review.rating} ★
                  </span>
                </div>
                
                <p className="card-text small">{review.body}</p>
                
                <div className="mt-auto">
                  <div className="d-flex justify-content-between align-items-center">
                    <small className="text-muted">
                      By: {review.userEmail || 'Anonymous'}
                    </small>
                    {user && user.uid === review.userId && (
                      <span className="badge bg-info">Your Review</span>
                    )}
                  </div>
                  
                  <small className="text-muted d-block mt-1">
                    {formatDate(review.createdAt)}
                  </small>
                  
                  {user && user.uid === review.userId && (
                    <div className="mt-2">
                      <Link 
                        to={`/edit-review/${review.id}`}
                        state={{ review }}
                        className="btn btn-sm btn-outline-primary me-1"
                      >
                        Edit
                      </Link>
                      <Link 
                        to="/profile" 
                        className="btn btn-sm btn-outline-secondary"
                      >
                        Manage
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {!loading && reviews.length === 0 && !error && (
        <div className="alert alert-info text-center">
          <h5>No Reviews Yet</h5>
          <p>Be the first to write a review!</p>
          <Link to="/browse" className="btn btn-primary">
            Browse Restaurants
          </Link>
        </div>
      )}
    </div>
  );
}