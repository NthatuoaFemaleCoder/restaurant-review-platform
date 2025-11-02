import React from 'react';
import { Link } from 'react-router-dom';
import { getAuth } from 'firebase/auth';

export default function Home() {
  const auth = getAuth();
  const user = auth.currentUser;

  return (
    <div className="text-center">
      <div className="hero-section bg-primary text-white py-5 rounded mb-5">
        <h1 className="display-4">Welcome to Restaurant Review Platform</h1>
        <p className="lead">Hello, {user?.email}! Discover, review, and share your culinary experiences.</p>
      </div>
      
      <div className="row mt-5">
        <div className="col-md-3 mb-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <div className="text-primary mb-3">
                <i className="bi bi-search display-6"></i>
              </div>
              <h5 className="card-title">Browse Restaurants</h5>
              <p className="card-text">Discover and explore restaurants in your area.</p>
              <Link to="/browse" className="btn btn-primary">Browse Now</Link>
            </div>
          </div>
        </div>
        
        <div className="col-md-3 mb-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <div className="text-success mb-3">
                <i className="bi bi-chat-text display-6"></i>
              </div>
              <h5 className="card-title">All Reviews</h5>
              <p className="card-text">See what others are saying about restaurants.</p>
              <Link to="/all-reviews" className="btn btn-success">View All</Link>
            </div>
          </div>
        </div>
        
        <div className="col-md-3 mb-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <div className="text-warning mb-3">
                <i className="bi bi-person display-6"></i>
              </div>
              <h5 className="card-title">My Reviews</h5>
              <p className="card-text">View and manage your restaurant reviews.</p>
              <Link to="/profile" className="btn btn-warning">My Reviews</Link>
            </div>
          </div>
        </div>
        
        <div className="col-md-3 mb-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <div className="text-info mb-3">
                <i className="bi bi-info-circle display-6"></i>
              </div>
              <h5 className="card-title">About</h5>
              <p className="card-text">Learn more about our platform.</p>
              <Link to="/about" className="btn btn-info">About Us</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="row mt-5">
        <div className="col-md-8 mx-auto">
          <div className="card">
            <div className="card-body">
              <h4>Getting Started</h4>
              <ol className="text-start">
                <li>Browse restaurants to find places you've visited</li>
                <li>Read reviews from other users</li>
                <li>Write your own reviews and rate your experiences</li>
                <li>Manage your reviews in your profile</li>
                <li>Edit or delete your reviews anytime</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}