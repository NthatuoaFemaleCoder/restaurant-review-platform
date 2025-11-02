import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { updateReview, fetchReviewById } from '../services/api';
import { auth } from '../firebase';

export default function EditReview() {
  const { reviewId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [review, setReview] = useState(location.state?.review || null);
  const [rating, setRating] = useState(5);
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const user = auth.currentUser;

  useEffect(() => {
    const loadReview = async () => {
      if (!review && reviewId) {
        setLoading(true);
        try {
          const reviewData = await fetchReviewById(reviewId);
          setReview(reviewData);
          setRating(reviewData.rating);
          setBody(reviewData.body || '');
        } catch (error) {
          console.error('Error loading review:', error);
          setError(`Failed to load review: ${error.message}`);
        } finally {
          setLoading(false);
        }
      } else if (review) {
        setRating(review.rating);
        setBody(review.body || '');
      }
    };

    loadReview();
  }, [review, reviewId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      alert('Please sign in to update reviews');
      return;
    }

    if (!body.trim()) {
      setError('Please write a review before submitting.');
      return;
    }

    if (review.userId !== user.uid) {
      setError('You can only edit your own reviews.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const token = await user.getIdToken();
      await updateReview(token, reviewId, {
        rating: Number(rating),
        body: body.trim()
      });

      alert('Review updated successfully!');
      navigate('/profile');
    } catch (error) {
      console.error('Error updating review:', error);
      setError(`Failed to update review: ${error.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-4">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading review...</p>
      </div>
    );
  }

  if (error && !loading) {
    return (
      <div className="alert alert-danger">
        <h4>Error</h4>
        <p>{error}</p>
        <button 
          className="btn btn-primary" 
          onClick={() => navigate('/profile')}
        >
          Back to Profile
        </button>
      </div>
    );
  }

  if (!review) {
    return (
      <div className="alert alert-warning">
        <h4>Review Not Found</h4>
        <p>The review you're trying to edit doesn't exist.</p>
        <button 
          className="btn btn-primary" 
          onClick={() => navigate('/profile')}
        >
          Back to Profile
        </button>
      </div>
    );
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-8">
        <div className="card">
          <div className="card-body">
            <h2>Edit Your Review</h2>
            <p className="text-muted">
              Editing review for: <strong>{review.restaurantName}</strong>
            </p>

            {error && (
              <div className="alert alert-danger">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Rating</label>
                <select 
                  className="form-select" 
                  value={rating} 
                  onChange={(e) => setRating(e.target.value)}
                  required
                  disabled={submitting}
                >
                  <option value="5">5 - Excellent</option>
                  <option value="4">4 - Very Good</option>
                  <option value="3">3 - Good</option>
                  <option value="2">2 - Fair</option>
                  <option value="1">1 - Poor</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Your Review *</label>
                <textarea 
                  className="form-control" 
                  value={body} 
                  onChange={(e) => setBody(e.target.value)}
                  rows="5"
                  placeholder="Share your experience at this restaurant..."
                  required
                  disabled={submitting}
                  minLength="10"
                />
                <div className="form-text">
                  Minimum 10 characters required
                </div>
              </div>

              <div className="d-flex gap-2">
                <button 
                  type="submit"
                  className="btn btn-primary"
                  disabled={submitting || !body.trim() || body.trim().length < 10}
                >
                  {submitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      Updating...
                    </>
                  ) : (
                    'Update Review'
                  )}
                </button>

                <button 
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => navigate('/profile')}
                  disabled={submitting}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}