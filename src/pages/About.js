import React from 'react';

export default function About() {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <div className="hero-section bg-gradient-primary text-white text-center py-5 mb-5 rounded">
        <div className="container">
          <h1 className="display-4 fw-bold mb-3">About Restaurant Review Platform</h1>
          <p className="lead mb-4">
            Discover, Review, and Share Your Culinary Experiences Across Lesotho
          </p>
          <div className="row justify-content-center">
            <div className="col-md-8">
              <p className="mb-0">
                A modern platform connecting food enthusiasts with the best dining experiences 
                throughout the beautiful districts of Lesotho.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        {/* Mission Section */}
        <div className="row mb-5">
          <div className="col-lg-8 mx-auto">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                <h3 className="card-title text-primary mb-4">Our Mission</h3>
                <p className="card-text fs-5">
                  To create a vibrant community where food lovers can discover authentic dining experiences, 
                  share honest reviews, and help local restaurants thrive across all 10 districts of Lesotho.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="row mb-5">
          <div className="col-12">
            <h2 className="text-center mb-4">Platform Features</h2>
            <div className="row g-4">
              <div className="col-md-6 col-lg-4">
                <div className="card h-100 feature-card border-0 shadow-sm">
                  <div className="card-body text-center p-4">
                    <div className="feature-icon bg-primary text-white rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center">
                      <i className="bi bi-search fs-4"></i>
                    </div>
                    <h5 className="card-title">Smart Restaurant Discovery</h5>
                    <p className="card-text text-muted">
                      Browse restaurants across all 10 districts of Lesotho with intelligent search and filtering.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="col-md-6 col-lg-4">
                <div className="card h-100 feature-card border-0 shadow-sm">
                  <div className="card-body text-center p-4">
                    <div className="feature-icon bg-success text-white rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center">
                      <i className="bi bi-chat-text fs-4"></i>
                    </div>
                    <h5 className="card-title">Authentic Reviews</h5>
                    <p className="card-text text-muted">
                      Read genuine reviews from real customers and share your own dining experiences.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="col-md-6 col-lg-4">
                <div className="card h-100 feature-card border-0 shadow-sm">
                  <div className="card-body text-center p-4">
                    <div className="feature-icon bg-warning text-white rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center">
                      <i className="bi bi-pencil-square fs-4"></i>
                    </div>
                    <h5 className="card-title">Manage Your Content</h5>
                    <p className="card-text text-muted">
                      Full control over your reviews - create, edit, or delete them anytime.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="col-md-6 col-lg-4">
                <div className="card h-100 feature-card border-0 shadow-sm">
                  <div className="card-body text-center p-4">
                    <div className="feature-icon bg-info text-white rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center">
                      <i className="bi bi-shield-check fs-4"></i>
                    </div>
                    <h5 className="card-title">Secure Authentication</h5>
                    <p className="card-text text-muted">
                      Protected with Firebase Authentication ensuring your data stays safe.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="col-md-6 col-lg-4">
                <div className="card h-100 feature-card border-0 shadow-sm">
                  <div className="card-body text-center p-4">
                    <div className="feature-icon bg-danger text-white rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center">
                      <i className="bi bi-phone fs-4"></i>
                    </div>
                    <h5 className="card-title">Mobile Friendly</h5>
                    <p className="card-text text-muted">
                      Fully responsive design that works perfectly on all devices and screen sizes.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="col-md-6 col-lg-4">
                <div className="card h-100 feature-card border-0 shadow-sm">
                  <div className="card-body text-center p-4">
                    <div className="feature-icon bg-secondary text-white rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center">
                      <i className="bi bi-lightning fs-4"></i>
                    </div>
                    <h5 className="card-title">Real-time Updates</h5>
                    <p className="card-text text-muted">
                      Instant updates with Firebase Firestore for the latest reviews and ratings.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technology Stack */}
        <div className="row mb-5">
          <div className="col-12">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">
                <h3 className="card-title text-primary mb-4">Technology Stack</h3>
                <div className="row">
                  <div className="col-md-6">
                    <div className="tech-item mb-4">
                      <h5 className="text-success mb-2">Frontend</h5>
                      <ul className="list-unstyled">
                        <li className="mb-2">
                          <strong>React</strong> - Modern component-based UI framework
                        </li>
                        <li className="mb-2">
                          <strong>React Router</strong> - Client-side routing
                        </li>
                        <li className="mb-2">
                          <strong>Bootstrap 5</strong> - Responsive CSS framework
                        </li>
                        <li className="mb-2">
                          <strong>Custom CSS</strong> - Modern design system with CSS variables
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="tech-item mb-4">
                      <h5 className="text-warning mb-2">Backend & Services</h5>
                      <ul className="list-unstyled">
                        <li className="mb-2">
                          <strong>Node.js + Express</strong> - RESTful API server
                        </li>
                        <li className="mb-2">
                          <strong>Firebase Auth</strong> - Secure user authentication
                        </li>
                        <li className="mb-2">
                          <strong>Firestore</strong> - Real-time NoSQL database
                        </li>
                        <li className="mb-2">
                          <strong>Yelp Fusion API</strong> - Restaurant data with mock fallback
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="row mb-5">
          <div className="col-12">
            <h2 className="text-center mb-4">How It Works</h2>
            <div className="row g-4">
              <div className="col-md-4">
                <div className="text-center">
                  <div className="step-number bg-primary text-white rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center">
                    1
                  </div>
                  <h5>Browse & Discover</h5>
                  <p className="text-muted">
                    Search restaurants by district or cuisine type across Lesotho
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="text-center">
                  <div className="step-number bg-success text-white rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center">
                    2
                  </div>
                  <h5>Read & Research</h5>
                  <p className="text-muted">
                    Check reviews and ratings from other food enthusiasts
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="text-center">
                  <div className="step-number bg-warning text-white rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center">
                    3
                  </div>
                  <h5>Share & Connect</h5>
                  <p className="text-muted">
                    Post your own reviews and help others discover great places
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Coverage Area */}
        <div className="row">
          <div className="col-12">
            <div className="card border-0 shadow-sm bg-light">
              <div className="card-body p-4">
                <h3 className="card-title text-primary mb-4">Coverage Area</h3>
                <p className="lead mb-4">
                  We cover all 10 districts of Lesotho, bringing you the best dining experiences from every corner of the country.
                </p>
                <div className="row">
                  <div className="col-md-6">
                    <ul className="list-unstyled">
                      <li className="mb-2">🏛️ <strong>Maseru</strong> - Capital City</li>
                      <li className="mb-2">🌄 <strong>Leribe</strong> - Scenic Highlands</li>
                      <li className="mb-2">🏔️ <strong>Berea</strong> - Mountain Views</li>
                      <li className="mb-2">🌾 <strong>Mafeteng</strong> - Agricultural Heartland</li>
                      <li className="mb-2">⛰️ <strong>Mohale's Hoek</strong> - Southern Charm</li>
                    </ul>
                  </div>
                  <div className="col-md-6">
                    <ul className="list-unstyled">
                      <li className="mb-2">🏞️ <strong>Quthing</strong> - Riverside Dining</li>
                      <li className="mb-2">🗻 <strong>Qacha's Nek</strong> - Border Town Flavors</li>
                      <li className="mb-2">🏔️ <strong>Mokhotlong</strong> - Highland Cuisine</li>
                      <li className="mb-2">⛰️ <strong>Thaba-Tseka</strong> - Mountain Traditions</li>
                      <li className="mb-2">🌅 <strong>Buthe-Buthe</strong> - Northern Delights</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="row mt-5">
          <div className="col-12 text-center">
            <div className="card border-0 bg-primary text-white">
              <div className="card-body py-5">
                <h3 className="card-title mb-3">Ready to Explore?</h3>
                <p className="card-text mb-4 fs-5">
                  Join our community of food lovers and start discovering amazing restaurants across Lesotho today!
                </p>
                <div className="d-flex justify-content-center gap-3 flex-wrap">
                  <a href="/browse" className="btn btn-light btn-lg px-4">
                    Browse Restaurants
                  </a>
                  <a href="/all-reviews" className="btn btn-outline-light btn-lg px-4">
                    Read Reviews
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}