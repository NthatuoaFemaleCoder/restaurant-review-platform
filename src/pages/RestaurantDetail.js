import React, { useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { fetchReviewsByRestaurant, createReview } from '../services/api';
import { auth } from '../firebase';

export default function RestaurantDetail() {
  const { id } = useParams();
  const location = useLocation();
  const restaurant = location.state?.restaurant || null;
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const user = auth.currentUser;

  async function loadReviews() {
    setLoading(true);
    try {
      const data = await fetchReviewsByRestaurant(id);
      setReviews(data);
    } catch (error) {
      console.error('Error loading reviews:', error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadReviews();
  }, [id]);

  async function submitReview(e) {
    e.preventDefault();
    
    if (!user) {
      alert('Please sign in to post a review');
      return;
    }
    
    if (!body.trim()) {
      setSubmitError('Please write a review before submitting.');
      return;
    }
    
    setSubmitting(true);
    setSubmitError('');
    
    try {
      console.log('🔄 Starting review submission...');
      
      const token = await user.getIdToken();
      console.log('✅ Got Firebase ID token');
      
      const payload = { 
        restaurantId: id, 
        restaurantName: restaurant?.name || 'Unknown Restaurant',
        rating: Number(rating), 
        body: body.trim(),
        userId: user.uid,
        userEmail: user.email
      };
      
      console.log('📦 Payload:', payload);
      
      const result = await createReview(token, payload);
      console.log('✅ Review created successfully:', result);
      
      // Reset form
      setBody('');
      setRating(5);
      setSubmitError('');
      
      // Reload reviews
      await loadReviews();
      
      // Show success message
      alert('Review submitted successfully!');
      
    } catch (error) {
      console.error('❌ Error submitting review:', error);
      setSubmitError(`Failed to submit review: ${error.message}`);
    } finally {
      setSubmitting(false);
    }
  }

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
      <h2>{restaurant?.name || 'Restaurant Details'}</h2>
      {restaurant && (
        <div className="card mb-4">
          <div className="row g-0">
            <div className="col-md-4">
              {restaurant.image_url ? (
                <img 
                  src={restaurant.image_url} 
                  className="img-fluid rounded-start h-100" 
                  alt={restaurant.name}
                  style={{ objectFit: 'cover', minHeight: '250px' }}
                />
              ) : (
                <div className="d-flex align-items-center justify-content-center bg-light h-100">
                  <span className="text-muted">No Image</span>
                </div>
              )}
            </div>
            <div className="col-md-8">
              <div className="card-body">
                <h1 className="card-title">{restaurant.name}</h1>
                
                <div className="mb-3">
                  <span className="badge bg-primary me-2">
                    {restaurant.rating} ★ ({restaurant.review_count || 0} reviews)
                  </span>
                  {restaurant.price && (
                    <span className="badge bg-secondary me-2">{restaurant.price}</span>
                  )}
                  {restaurant.categories && restaurant.categories.map((category, index) => (
                    <span key={index} className="badge bg-light text-dark me-1">
                      {category.title}
                    </span>
                  ))}
                </div>

                <p className="card-text">
                  <strong>📍 Address:</strong><br />
                  {restaurant.location.address1 && `${restaurant.location.address1}, `}
                  {restaurant.location.city}, {restaurant.location.state} {restaurant.location.zip_code}
                </p>

                {restaurant.phone && (
                  <p className="card-text">
                    <strong>📞 Phone:</strong> {restaurant.phone}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Review Form */}
      {user ? (
        <div className="card mb-4">
          <div className="card-body">
            <h5>Write a Review</h5>
            
            {submitError && (
              <div className="alert alert-danger">
                {submitError}
              </div>
            )}
            
            <form onSubmit={submitReview}>
              <div className="row">
                <div className="col-md-3 mb-3">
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
                <div className="col-md-9 mb-3">
                  <label className="form-label">Your Review *</label>
                  <textarea 
                    className="form-control" 
                    value={body} 
                    onChange={(e) => setBody(e.target.value)}
                    rows="3"
                    placeholder="Share your experience at this restaurant..."
                    required
                    disabled={submitting}
                    minLength="10"
                  />
                  <div className="form-text">
                    Minimum 10 characters required
                  </div>
                </div>
              </div>
              <button 
                className="btn btn-primary" 
                type="submit"
                disabled={submitting || !body.trim() || body.trim().length < 10}
              >
                {submitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" />
                    Submitting...
                  </>
                ) : (
                  'Submit Review'
                )}
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="alert alert-info">
          <strong>Want to share your experience?</strong> Please sign in to write a review.
        </div>
      )}

      {/* Reviews Section */}
      <div className="card">
        <div className="card-body">
          <h4>Customer Reviews ({reviews.length})</h4>
          
          {loading && (
            <div className="text-center py-3">
              <div className="spinner-border text-primary">
                <span className="visually-hidden">Loading reviews...</span>
              </div>
            </div>
          )}
          
          {!loading && reviews.length === 0 && (
            <p className="text-muted">No reviews yet. Be the first to review!</p>
          )}
          
          {reviews.map(review => (
            <div className="card mb-3" key={review.id}>
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <div>
                    <span className="badge bg-warning text-dark me-2">
                      {review.rating} ★
                    </span>
                    <strong>{review.userEmail || `User ${review.userId?.substring(0, 8)}`}</strong>
                    {user && user.uid === review.userId && (
                      <span className="badge bg-info ms-2">Your Review</span>
                    )}
                  </div>
                  <small className="text-muted">
                    {formatDate(review.createdAt)}
                  </small>
                </div>
                <p className="card-text mb-0">{review.body}</p>
                {user && user.uid === review.userId && (
                  <div className="mt-2">
                    <a 
                      href={`/edit-review/${review.id}`}
                      className="btn btn-sm btn-outline-primary me-1"
                    >
                      Edit
                    </a>
                    <a 
                      href="/profile" 
                      className="btn btn-sm btn-outline-secondary"
                    >
                      Manage
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}