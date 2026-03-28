// NgoSelector.jsx - Select which NGO to manage
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import './NgoSelector.css';
import API_BASE_URL from "../config";

export default function NgoSelector() {
  const [ngos, setNgos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadNgos();
  }, []);

  const loadNgos = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${API_BASE_URL}/ngo/all`);
      setNgos(response.data);
    } catch (error) {
      console.error('Error loading NGOs:', error);
      setError('Failed to load NGOs. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const selectNgo = (ngo) => {
    // Store NGO details in localStorage
    localStorage.setItem('ngoId', ngo.id);
    localStorage.setItem('ngoName', ngo.ngoName);
    localStorage.setItem('ngoEmail', ngo.email);
    localStorage.setItem('ngoCity', ngo.city);
    localStorage.setItem('ngoState', ngo.state);
    localStorage.setItem('userType', 'NGO');

    // Navigate to dashboard in SAME window
    window.location.href = '/ngo/dashboard';
  };

  const filteredNgos = ngos.filter(ngo =>
    ngo.ngoName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ngo.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (ngo.state && ngo.state.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (loading) {
    return (
      <div className="ngo-selector-loading">
        <div className="spinner"></div>
        <p>Loading NGOs...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="ngo-selector-error">
        <div className="error-icon">⚠️</div>
        <h3>Error Loading NGOs</h3>
        <p>{error}</p>
        <button onClick={loadNgos} className="retry-btn">
          🔄 Retry
        </button>
      </div>
    );
  }

  return (
    <div className="ngo-selector-page">
      {/* Close Button */}
      <button 
        onClick={() => navigate("/adminhome")}
        className="close-window-btn"
        title="Close this window"
      >
        ✕ Close
      </button>

      <div className="ngo-selector-container">
        <div className="selector-header">
          <h1>🏢 NGO Management Portal</h1>
          <p>Select an NGO to manage donations</p>
        </div>

        <div className="search-section">
          <div className="search-wrapper">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search NGOs by name, city, or state..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            {searchTerm && (
              <button 
                className="clear-search"
                onClick={() => setSearchTerm('')}
                title="Clear search"
              >
                ✕
              </button>
            )}
          </div>
          <p className="ngo-count">
            {filteredNgos.length === ngos.length 
              ? `Showing all ${ngos.length} NGOs`
              : `Showing ${filteredNgos.length} of ${ngos.length} NGOs`
            }
          </p>
        </div>

        <div className="ngos-grid">
          {filteredNgos.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <h3>No NGOs found</h3>
              <p>
                {searchTerm 
                  ? `No results for "${searchTerm}". Try a different search term.`
                  : 'No NGOs available at the moment.'
                }
              </p>
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')}
                  className="clear-filter-btn"
                >
                  Clear Search
                </button>
              )}
            </div>
          ) : (
            filteredNgos.map(ngo => (
              <div
                key={ngo.id}
                className="ngo-card"
                onClick={() => selectNgo(ngo)}
              >
                <div className="ngo-image">
                  {ngo.imageUrl ? (
                    <img src={ngo.imageUrl} alt={ngo.ngoName} />
                  ) : (
                    <div className="placeholder-image">🏢</div>
                  )}
                </div>

                <div className="ngo-content">
                  <h3>{ngo.ngoName}</h3>
                  
                  <div className="ngo-details">
                    <div className="detail-item">
                      <span className="icon">📍</span>
                      <span>{ngo.city}{ngo.state ? `, ${ngo.state}` : ''}</span>
                    </div>
                    
                    {ngo.phone && (
                      <div className="detail-item hide-mobile">
                        <span className="icon">📞</span>
                        <span>{ngo.phone}</span>
                      </div>
                    )}

                    {ngo.email && (
                      <div className="detail-item hide-mobile">
                        <span className="icon">📧</span>
                        <span>{ngo.email}</span>
                      </div>
                    )}
                    
                    {ngo.foundationYear && (
                      <div className="detail-item hide-mobile">
                        <span className="icon">📅</span>
                        <span>Est. {ngo.foundationYear}</span>
                      </div>
                    )}
                  </div>

                  {ngo.description && (
                    <p className="ngo-description">
                      {ngo.description.length > 120 
                        ? `${ngo.description.substring(0, 120)}...` 
                        : ngo.description
                      }
                    </p>
                  )}

                  <button 
                    className="select-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      selectNgo(ngo);
                    }}
                  >
                    Manage Donations →
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {ngos.length === 0 && !loading && !error && (
          <div className="empty-state">
            <div className="empty-icon">🏢</div>
            <h3>No NGOs Registered</h3>
            <p>There are no NGOs in the system yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}