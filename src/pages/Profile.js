import React, { useEffect, useState } from 'react';
import { auth } from '../firebase';
import { deleteReview, fetchUserReviews } from '../services/api';

export default function Profile() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [backendStatus, setBackendStatus] = useState('checking');
  const user = auth.currentUser;

  // Test backend connection
  const testBackendConnection = async () => {
    try {
      const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:4000';
      const response = await fetch(`${API_BASE}/api/health`);
      if (response.ok) {
        setBackendStatus('connected');
        return true;
      } else {
        setBackendStatus('failed');
        return false;
      }
    } catch (error) {
      console.error('Backend connection test failed:', error);
      setBackendStatus('failed');
      return false;
    }
  };

  async function loadMyReviews() {
    if (!user) return;
    
    setLoading(true);
    setError('');
    
    // First test backend connection
    const isBackendConnected = await testBackendConnection();
    
    if (!isBackendConnected) {
      setError('Backend server is not running. Please start your backend server on port 4000.');
      setLoading(false);
      return;
    }

    try {
      console.log('Loading reviews for user:', user.uid);
      
      const userReviews = await fetchUserReviews(user.uid);
      console.log('Fetched reviews:', userReviews);
      
      setReviews(userReviews);
      
      if (userReviews.length === 0) {
        setError('No reviews found. Start by reviewing some restaurants!');
      }
    } catch (error) {
      console.error('Error loading reviews:', error);
      setError('Failed to load reviews. Please try again.');
      setReviews([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMyReviews();
  }, [user]);

  async function handleDelete(reviewId) {
    if (!user || !reviewId) return;
    
    if (!window.confirm('Are you sure you want to delete this review?')) return;
    
    try {
      const token = await user.getIdToken();
      await deleteReview(token, reviewId);
      await loadMyReviews();
    } catch (error) {
      console.error('Error deleting review:', error);
      alert('Error deleting review. Please try again.');
    }
  }

  if (!user) {
    return (
      <div className="alert alert-warning">
        Please sign in to see your reviews.
      </div>
    );
  }

  return (
    <div>
      <h2>My Reviews</h2>
      <p>Welcome, {user.email}!</p>
      
      {/* Backend Status */}
      {backendStatus === 'failed' && (
        <div className="alert alert-danger">
          <strong>Backend Connection Issue:</strong> 
          <p className="mb-0">
            Cannot connect to the backend server. Please make sure your backend is running on port 4000.
            <br />
            <small>Run: <code>node server.js</code> in your backend directory</small>
          </p>
        </div>
      )}
      
      {/* Error Message */}
      {error && backendStatus === 'connected' && (
        <div className="alert alert-warning">
          {error}
        </div>
      )}
      
      {/* Loading State */}
      {loading && (
        <div className="text-center py-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">
            {backendStatus === 'checking' ? 'Checking backend connection...' : 'Loading your reviews...'}
          </p>
        </div>
      )}
      
      {/* No Reviews State */}
      {!loading && reviews.length === 0 && backendStatus === 'connected' && !error && (
        <div className="alert alert-info">
          <h5>No Reviews Yet</h5>
          <p className="mb-0">
            You haven't written any reviews yet. Browse restaurants and share your experiences!
          </p>
        </div>
      )}
      
      {/* Reviews List */}
      {reviews.length > 0 && (
        <div className="row">
          <div className="col-12">
            <h5>Your Reviews ({reviews.length})</h5>
            {reviews.map((review) => (
              <div className="card mb-4" key={review.id}>
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                      <h5 className="card-title mb-1 text-primary">
                        {review.restaurantName || `Restaurant: ${review.restaurantId}`}
                      </h5>
                      <div className="d-flex align-items-center">
                        <span className="badge bg-warning text-dark me-2">
                          {review.rating} ★ Rating
                        </span>
                        <small className="text-muted">
                          Review ID: {review.id.substring(0, 8)}...
                        </small>
                      </div>
                    </div>
                    <button 
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleDelete(review.id)}
                      title="Delete this review"
                    >
                      Delete
                    </button>
                  </div>
                  
                  <p className="card-text bg-light p-3 rounded">{review.body}</p>
                  
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <small className="text-muted">
                      <strong>Reviewed on:</strong> {review.createdAt ? 
                        new Date(review.createdAt.seconds * 1000).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        }) : 
                        'Recently'
                      }
                    </small>
                    <small className="text-muted">
                      <strong>User:</strong> {review.userEmail || user.email}
                    </small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {/* Debug Information */}
      <div className="mt-4 p-3 bg-light rounded small">
        <h6>Debug Information:</h6>
        <ul className="mb-0">
          <li>User ID: {user.uid}</li>
          <li>Backend URL: {process.env.REACT_APP_API_BASE || 'http://localhost:4000'}</li>
          <li>Backend Status: 
            <span className={`badge ms-2 ${
              backendStatus === 'connected' ? 'bg-success' : 
              backendStatus === 'failed' ? 'bg-danger' : 'bg-warning'
            }`}>
              {backendStatus}
            </span>
          </li>
          <li>Reviews Count: {reviews.length}</li>
        </ul>
      </div>
    </div>
  );
}