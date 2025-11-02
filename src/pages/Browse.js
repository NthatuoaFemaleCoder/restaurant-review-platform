import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { searchRestaurants } from '../services/api';

export default function Browse() {
  const [searchTerm, setSearchTerm] = useState('restaurants');
  const [location, setLocation] = useState('Maseru');
  const [sortBy, setSortBy] = useState('best_match');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  // Debounced search function
  const doSearch = useCallback(async (searchLocation = location) => {
    setLoading(true);
    setError('');
    setHasSearched(true);
    
    try {
      const data = await searchRestaurants(searchTerm, searchLocation, sortBy);
      setResults(data.businesses || []);
      
      if (data.businesses && data.businesses.length === 0) {
        setError(`No restaurants found in ${searchLocation}. Try a different location.`);
      }
    } catch (err) {
      console.error('Search error:', err);
      setError('Failed to search restaurants. Please try again.');
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, [searchTerm, sortBy, location]);

  // Auto-search when location changes (with debounce)
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (location.trim() && hasSearched) {
        doSearch(location);
      }
    }, 800); // 800ms debounce

    return () => clearTimeout(timeoutId);
  }, [location, doSearch, hasSearched]);

  // Initial search on component mount
  useEffect(() => {
    doSearch();
  }, [doSearch]);

  const popularLocations = [
    { name: 'Maseru', emoji: '🏛️' },
    { name: 'Leribe', emoji: '🌄' },
    { name: 'Berea', emoji: '🏔️' },
    { name: 'Mafeteng', emoji: '🌾' },
    { name: 'Mohale\'s Hoek', emoji: '⛰️' },
    { name: 'Quthing', emoji: '🏞️' },
    { name: 'Qacha\'s Nek', emoji: '🗻' },
    { name: 'Mokhotlong', emoji: '🏔️' },
    { name: 'Thaba-Tseka', emoji: '⛰️' },
    { name: 'Buthe-Buthe', emoji: '🌅' }
  ];

  const popularSearches = [
    { term: 'pizza', location: 'Maseru' },
    { term: 'fast food', location: 'Maseru' },
    { term: 'fine dining', location: 'Maseru' },
    { term: 'coffee', location: 'Maseru' },
    { term: 'african food', location: 'Maseru' },
    { term: 'chicken', location: 'Maseru' },
    { term: 'burgers', location: 'Maseru' }
  ];

  const handlePopularSearch = (term, loc) => {
    setSearchTerm(term);
    setLocation(loc);
    // Trigger search immediately for popular searches
    doSearch(loc);
  };

  const handleLocationChange = (e) => {
    const newLocation = e.target.value;
    setLocation(newLocation);
    // Search will be triggered automatically by useEffect
  };

  const handleLocationSelect = (loc) => {
    setLocation(loc);
    // Trigger search immediately for location selection
    doSearch(loc);
  };

  return (
    <div>
      <div className="row">
        <div className="col-md-8">
          <h2>Browse Restaurants</h2>
          <p className="text-muted">
            Discover restaurants across Lesotho. Start typing a district name or select from popular locations.
          </p>
        </div>
      </div>

      {/* Search Form */}
      <div className="card mb-4">
        <div className="card-body">
          <form onSubmit={(e) => { e.preventDefault(); doSearch(); }}>
            <div className="row g-3 align-items-end">
              <div className="col-md-4">
                <label className="form-label">What are you looking for?</label>
                <input 
                  type="text" 
                  className="form-control"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="e.g., pizza, burgers, coffee..."
                />
              </div>
              <div className="col-md-3">
                <label className="form-label">
                  Location 
                  {loading && <span className="spinner-border spinner-border-sm ms-2" style={{width: '1rem', height: '1rem'}}></span>}
                </label>
                <input 
                  type="text" 
                  className="form-control"
                  value={location}
                  onChange={handleLocationChange}
                  placeholder="District or city..."
                  list="locationSuggestions"
                />
                <datalist id="locationSuggestions">
                  {popularLocations.map((loc, index) => (
                    <option key={index} value={loc.name} />
                  ))}
                </datalist>
              </div>
              <div className="col-md-3">
                <label className="form-label">Sort by</label>
                <select 
                  className="form-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="best_match">Best Match</option>
                  <option value="rating">Highest Rated</option>
                  <option value="review_count">Most Reviewed</option>
                </select>
              </div>
              <div className="col-md-2">
                <button 
                  type="submit" 
                  className="btn btn-primary w-100"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      Searching...
                    </>
                  ) : (
                    'Search'
                  )}
                </button>
              </div>
            </div>
          </form>

          {/* Popular Locations */}
          <div className="mt-4">
            <small className="text-muted">Popular locations in Lesotho: </small>
            <div className="d-flex flex-wrap gap-2 mt-2">
              {popularLocations.map((loc, index) => (
                <button
                  key={index}
                  type="button"
                  className="btn btn-outline-info btn-sm"
                  onClick={() => handleLocationSelect(loc.name)}
                  disabled={loading}
                >
                  {loc.emoji} {loc.name}
                </button>
              ))}
            </div>
          </div>

          {/* Popular Searches */}
          <div className="mt-3">
            <small className="text-muted">Popular searches: </small>
            <div className="d-flex flex-wrap gap-2 mt-2">
              {popularSearches.map((search, index) => (
                <button
                  key={index}
                  type="button"
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => handlePopularSearch(search.term, search.location)}
                  disabled={loading}
                >
                  {search.term} in {search.location}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="alert alert-warning">
          {error}
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Searching for restaurants in {location}...</p>
        </div>
      )}

      {/* Results */}
      {!loading && hasSearched && (
        <div className="row">
          <div className="col-12 mb-3">
            <div className="d-flex justify-content-between align-items-center">
              <h4>
                {results.length > 0 ? (
                  `Found ${results.length} restaurant${results.length !== 1 ? 's' : ''} in ${location}`
                ) : (
                  `No restaurants found in ${location}`
                )}
              </h4>
              {results.length > 0 && (
                <small className="text-muted">
                  Showing results for "{searchTerm}" in {location}
                </small>
              )}
            </div>
          </div>

          {results.map(restaurant => (
            <div className="col-lg-4 col-md-6 mb-4" key={restaurant.id}>
              <div className="card h-100 restaurant-card">
                <div className="position-relative">
                  {restaurant.image_url ? (
                    <img 
                      src={restaurant.image_url} 
                      className="card-img-top" 
                      alt={restaurant.name}
                      style={{ height: '200px', objectFit: 'cover' }}
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=300';
                      }}
                    />
                  ) : (
                    <div 
                      className="card-img-top d-flex align-items-center justify-content-center bg-light"
                      style={{ height: '200px' }}
                    >
                      <span className="text-muted">No Image</span>
                    </div>
                  )}
                  <div className="position-absolute top-0 end-0 m-2">
                    <span className="badge bg-success">
                      {restaurant.rating} ★
                    </span>
                  </div>
                </div>
                
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="card-title mb-0">{restaurant.name}</h5>
                    {restaurant.price && (
                      <span className="text-muted">{restaurant.price}</span>
                    )}
                  </div>
                  
                  <div className="mb-2">
                    {restaurant.categories && restaurant.categories.map((category, index) => (
                      <span key={index} className="badge bg-light text-dark me-1 mb-1">
                        {category.title}
                      </span>
                    ))}
                  </div>
                  
                  <p className="card-text text-muted small flex-grow-1">
                    <i className="bi bi-geo-alt"></i> 
                    {restaurant.location.address1 && ` ${restaurant.location.address1}, `}
                    {restaurant.location.city}
                  </p>
                  
                  <div className="d-flex justify-content-between align-items-center mt-auto">
                    <div>
                      {restaurant.review_count && (
                        <small className="text-muted">
                          {restaurant.review_count} reviews
                        </small>
                      )}
                    </div>
                    <Link 
                      to={`/restaurant/${restaurant.id}`} 
                      state={{ restaurant }}
                      className="btn btn-primary btn-sm"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* No Results State */}
      {!loading && hasSearched && results.length === 0 && !error && (
        <div className="text-center py-5">
          <div className="mb-4">
            <i className="bi bi-search display-1 text-muted"></i>
          </div>
          <h4 className="text-muted">No restaurants found in {location}</h4>
          <p className="text-muted">
            Try adjusting your search terms or try one of the popular locations above.
          </p>
          <div className="mt-4">
            <button 
              className="btn btn-primary me-2"
              onClick={() => setLocation('Maseru')}
            >
              Search in Maseru
            </button>
            <button 
              className="btn btn-outline-primary"
              onClick={() => setSearchTerm('restaurants')}
            >
              Search All Restaurants
            </button>
          </div>
        </div>
      )}
    </div>
  );
}