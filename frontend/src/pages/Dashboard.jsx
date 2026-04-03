import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/global.css';
import '../styles/Dashboard.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function Dashboard() {
  const [user, setUser] = useState(null);
  const [favourites, setFavourites] = useState([]);
  const [propertyId, setPropertyId] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetchingFavourites, setFetchingFavourites] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const navigate = useNavigate();

  const sampleProperties = [
    { id: 1, address: '123 Main St, New York, NY', price: '$500,000', beds: 4, baths: 3, sqft: '3,200', image: 'https://images.unsplash.com/photo-1512318926289-c1a01bb6a08d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60' },
    { id: 2, address: '456 Oak Ave, Los Angeles, CA', price: '$750,000', beds: 5, baths: 4, sqft: '4,500', image: 'https://images.unsplash.com/photo-1570129477492-45a003537e1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60' },
    { id: 3, address: '789 Pine Rd, Chicago, IL', price: '$400,000', beds: 3, baths: 2, sqft: '2,800', image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60' },
    { id: 4, address: '321 Elm Blvd, Houston, TX', price: '$600,000', beds: 4, baths: 3, sqft: '3,500', image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60' },
    { id: 5, address: '555 Maple Dr, Miami, FL', price: '$850,000', beds: 5, baths: 4, sqft: '4,200', image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60' },
    { id: 6, address: '777 Cedar Ln, Seattle, WA', price: '$650,000', beds: 4, baths: 3, sqft: '3,800', image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60' },
    { id: 7, address: '999 Birch Way, Boston, MA', price: '$550,000', beds: 3, baths: 3, sqft: '3,100', image: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60' },
    { id: 8, address: '222 Spruce St, Denver, CO', price: '$475,000', beds: 3, baths: 2, sqft: '2,900', image: 'https://images.unsplash.com/photo-1560518099-ce2b3a2b3bfb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60' }
  ];

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      const userData = localStorage.getItem('user');
      
      if (!token) {
        navigate('/');
        return;
      }

      try {
        const response = await fetch(`${API_URL}/favourites`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        
        if (response.ok) {
          const data = await response.json();
          setFavourites(data.data || []);
          
          if (userData) {
            const parsedUser = JSON.parse(userData);
            setUser(parsedUser);
          }
        } else {
          setError('Failed to load your favourites.');
        }
      } catch (err) {
        setError('Connection error. Please check if the backend is running.');
      } finally {
        setFetchingFavourites(false);
      }
    };

    fetchData();
  }, [navigate]);

  const handleAddFavourite = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const token = localStorage.getItem('token');
    const propertyIdNum = parseInt(propertyId, 10);

    if (!propertyId) {
      setError('Please enter a property ID.');
      return;
    }

    if (!sampleProperties.find(p => p.id === propertyIdNum)) {
      setError('Property not found. Please enter a valid ID (1-4).');
      return;
    }

    if (favourites.some(fav => fav.propertyId === propertyIdNum)) {
      setError('This property is already in your favourites.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/favourites`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ propertyId: propertyIdNum }),
      });

      if (response.ok) {
        setSuccess('Property added to favourites!');
        setPropertyId('');
        setShowAddForm(false);
        setFavourites([...favourites, { userId: 1, propertyId: propertyIdNum }]);
        setTimeout(() => setSuccess(''), 4000);
      } else {
        const data = await response.json();
        setError(data.message || 'Failed to add property.');
      }
    } catch (err) {
      setError('Connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFavourite = async (favPropertyId) => {
    const token = localStorage.getItem('token');
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/favourites/${favPropertyId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        setSuccess('Property removed from favourites!');
        setFavourites(favourites.filter(fav => fav.propertyId !== favPropertyId));
        setTimeout(() => setSuccess(''), 4000);
      } else {
        setError('Failed to remove property.');
      }
    } catch (err) {
      setError('Connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div className="dashboard-wrapper">
      <header className="dashboard-header">
        <div className="header-content">
          <div className="header-brand">
            <h1>Real Estate Hub</h1>
          </div>
          {user && (
            <div className="user-info">
              <div className="user-details">
                <p className="user-greeting">Welcome, <strong>{user.name || 'User'}</strong></p>
                <p className="user-role">Buyer Account</p>
              </div>
              <button onClick={handleLogout} className="btn-logout">
                Sign Out
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-container">
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          <section className="section favourites-section">
            <div className="section-header">
              <h2>My Favourite Properties</h2>
              <p className="section-subtitle">{favourites.length} saved properties</p>
            </div>

            {fetchingFavourites ? (
              <div className="loading-state">
                <div className="spinner"></div>
                <p>Loading your favourites...</p>
              </div>
            ) : favourites.length === 0 ? (
              <div className="empty-state">
                <p className="empty-title">No Favourite Properties Yet</p>
                <p className="empty-message">Start adding properties to your favourites list</p>
              </div>
            ) : (
              <div className="favourites-grid">
                {favourites.map((fav) => {
                  const prop = sampleProperties.find(p => p.id === fav.propertyId);
                  return (
                  <div key={fav.propertyId} className="property-card favourite-card">
                      <div className="property-image-wrapper">
                        <img src={prop?.image} alt={prop?.address} className="property-image" />
                        <span className="property-badge">Favourite</span>
                      </div>
                      <div className="property-header">
                      </div>
                      <div className="property-content">
                        <h3 className="property-address">{prop?.address}</h3>
                        <div className="property-details">
                          <div className="detail-item">
                            <span className="detail-icon">Beds</span>
                            <span>{prop?.beds}</span>
                          </div>
                          <div className="detail-item">
                            <span className="detail-icon">Baths</span>
                            <span>{prop?.baths}</span>
                          </div>
                          <div className="detail-item">
                            <span className="detail-icon">Size</span>
                            <span>{prop?.sqft} sqft</span>
                          </div>
                        </div>
                        <p className="property-price">{prop?.price}</p>
                      </div>
                      <button
                        onClick={() => handleRemoveFavourite(fav.propertyId)}
                        className="btn-remove"
                        disabled={loading}
                      >
                        {loading ? 'Removing...' : 'Remove'}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          <section className="section available-section">
            <div className="section-header">
              <h2>Available Properties</h2>
              <p className="section-subtitle">{sampleProperties.length} properties available</p>
            </div>
            <div className="properties-grid">
              {sampleProperties.map((prop) => {
                const isFavourited = favourites.some(fav => fav.propertyId === prop.id);
                return (
                  <div key={prop.id} className={"property-card " + (isFavourited ? 'is-favourited' : '')}>
                    <div className="property-image-wrapper">
                      <img src={prop.image} alt={prop.address} className="property-image" />
                      <button
                        onClick={() => {
                          if (isFavourited) {
                            handleRemoveFavourite(prop.id);
                          } else {
                            setPropertyId(prop.id.toString());
                            setShowAddForm(true);
                          }
                        }}
                        className={"like-button " + (isFavourited ? 'liked' : '')}
                        title={isFavourited ? 'Remove from favorites' : 'Add to favorites'}
                      >
                        {isFavourited ? '❤️' : '🤍'}
                      </button>
                    </div>
                    <div className="property-content">
                      <h3 className="property-address">{prop.address}</h3>
                      <div className="property-details">
                        <div className="detail-item">
                          <span className="detail-icon">Beds</span>
                          <span>{prop.beds}</span>
                        </div>
                        <div className="detail-item">
                          <span className="detail-icon">Baths</span>
                          <span>{prop.baths}</span>
                        </div>
                        <div className="detail-item">
                          <span className="detail-icon">Size</span>
                          <span>{prop.sqft} sqft</span>
                        </div>
                      </div>
                      <p className="property-price">{prop.price}</p>
                    </div>
                    <button
                      onClick={() => {
                        if (!isFavourited) {
                          setPropertyId(prop.id.toString());
                          setShowAddForm(true);
                        }
                      }}
                      className={"btn-add " + (isFavourited ? 'btn-disabled' : '')}
                      disabled={isFavourited}
                    >
                      {isFavourited ? 'Added' : 'Add to Favourites'}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {showAddForm && (
            <div className="modal-overlay" onClick={() => setShowAddForm(false)}>
              <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                  <h3>Add to Favourites</h3>
                  <button
                    className="btn-close"
                    onClick={() => setShowAddForm(false)}
                  >
                    X
                  </button>
                </div>
                <form onSubmit={handleAddFavourite} className="modal-form">
                  <div className="form-group">
                    <label>Property ID</label>
                    <input
                      type="number"
                      min="1"
                      max="4"
                      placeholder="Enter property ID (1-4)"
                      value={propertyId}
                      onChange={(e) => setPropertyId(e.target.value)}
                      className="form-input"
                      autoFocus
                    />
                  </div>
                  <div className="modal-actions">
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="btn-secondary"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn-primary"
                      disabled={loading}
                    >
                      {loading ? 'Adding...' : 'Add Property'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;