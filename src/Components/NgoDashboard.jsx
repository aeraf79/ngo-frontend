// NgoDashboard.jsx - FIXED VERSION WITH IMAGE UPLOAD
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './NgoDashboard.css';
import API_BASE_URL from "../config";

export default function NgoDashboard() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [allDonations, setAllDonations] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [selectedDonation, setSelectedDonation] = useState(null);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [error, setError] = useState(null);

  const [scheduleForm, setScheduleForm] = useState({
    pickupDate: '',
    pickupTime: '',
    specialInstructions: '',
    ngoNotes: ''
  });

  const [completeForm, setCompleteForm] = useState({
    beneficiariesCount: '',
    impactDescription: '',
    proofImage: null,
    proofImagePreview: null
  });

  const ngoId = localStorage.getItem('ngoId');
  const ngoName = localStorage.getItem('ngoName') || 'Your NGO';
  const ngoCity = localStorage.getItem('ngoCity') || '';
  const ngoState = localStorage.getItem('ngoState') || '';

  useEffect(() => {
    if (!ngoId) {
      window.location.href = '/ngo/select';
      return;
    }
    loadDonations();
  }, [filter, ngoId]);

  const loadDonations = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${API_BASE_URL}/donation/status/ngo/${ngoId}`);
      const allData = response.data;

      console.log('Loaded donations:', allData);

      setAllDonations(allData);

      if (filter === 'ALL') {
        setDonations(allData);
      } else {
        const filtered = allData.filter(d => d.status === filter);
        setDonations(filtered);
      }
    } catch (error) {
      console.error('Error loading donations:', error);
      setError('Failed to load donations. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (donationId, newStatus, additionalData = {}) => {
    try {
      const payload = {
        status: newStatus,
        updatedBy: 'NGO',
        ...additionalData
      };

      console.log('Updating status:', { donationId, payload });

      const response = await axios.put(
        `${API_BASE_URL}/donation/status/update/${donationId}`,
        payload
      );

      console.log('Update response:', response.data);

      showNotification(`✅ Status updated to ${newStatus}`, 'success');

      await loadDonations();

      setShowScheduleModal(false);
      setShowDetailsModal(false);
      setSelectedDonation(null);

    } catch (error) {
      console.error('Error updating status:', error);
      console.error('Error details:', error.response?.data);
      showNotification('❌ Failed to update status: ' + (error.response?.data?.message || error.message), 'error');
    }
  };

  const handleSchedulePickup = async (e) => {
    e.preventDefault();

    if (!scheduleForm.pickupDate || !scheduleForm.pickupTime) {
      showNotification('Please select both date and time', 'error');
      return;
    }

    const pickupDateTime = `${scheduleForm.pickupDate}T${scheduleForm.pickupTime}:00`;

    await updateStatus(selectedDonation.id, 'SCHEDULED', {
      pickupScheduledDate: pickupDateTime,
      specialInstructions: scheduleForm.specialInstructions,
      ngoNotes: scheduleForm.ngoNotes
    });

    setScheduleForm({
      pickupDate: '',
      pickupTime: '',
      specialInstructions: '',
      ngoNotes: ''
    });
  };

  const handleCompleteDonation = async (e) => {
    e.preventDefault();

    const payload = {
      beneficiariesCount: completeForm.beneficiariesCount ? parseInt(completeForm.beneficiariesCount) : null,
      impactDescription: completeForm.impactDescription
    };

    // Add image data if uploaded
    if (completeForm.proofImage) {
      payload.proofImageBase64 = completeForm.proofImage;
      payload.proofImageName = `donation_${selectedDonation.id}_proof.jpg`;
      payload.proofImageType = 'image/jpeg';
    }

    await updateStatus(selectedDonation.id, 'COMPLETED', payload);

    setCompleteForm({
      beneficiariesCount: '',
      impactDescription: '',
      proofImage: null,
      proofImagePreview: null
    });
    setShowCompleteModal(false);
  };

  const showNotification = (message, type = 'info') => {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 15px 25px;
      background: ${type === 'success' ? '#10b981' : '#ef4444'};
      color: white;
      border-radius: 8px;
      font-weight: 600;
      z-index: 10000;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      animation: slideIn 0.3s ease-out;
    `;
    document.body.appendChild(notification);
    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease-out';
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  };

  const getStatusColor = (status) => {
    const colors = {
      PENDING: '#9E9E9E',
      CONFIRMED: '#2196F3',
      SCHEDULED: '#FF9800',
      PICKED_UP: '#9C27B0',
      IN_TRANSIT: '#3F51B5',
      DELIVERED: '#4CAF50',
      COMPLETED: '#00C853'
    };
    return colors[status] || '#9E9E9E';
  };

  const getNextStatus = (currentStatus) => {
    const statusFlow = {
      PENDING: 'CONFIRMED',
      CONFIRMED: 'SCHEDULED',
      SCHEDULED: 'PICKED_UP',
      PICKED_UP: 'IN_TRANSIT',
      IN_TRANSIT: 'DELIVERED',
      DELIVERED: 'COMPLETED'
    };
    return statusFlow[currentStatus];
  };

  const getNextStatusLabel = (currentStatus) => {
    const labels = {
      PENDING: 'Confirm Donation',
      CONFIRMED: 'Schedule Pickup',
      SCHEDULED: 'Mark as Picked Up',
      PICKED_UP: 'Mark In Transit',
      IN_TRANSIT: 'Mark as Delivered',
      DELIVERED: 'Complete Donation'
    };
    return labels[currentStatus];
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (error) {
      return 'Invalid Date';
    }
  };

  const getDonationItemName = (donation) => {
    return donation.foodName ||
      donation.clothesType ||
      donation.itemName ||
      (donation.donationType === 'MONEY' ? `₹${donation.amount}` : 'Unknown');
  };

  const statusCounts = {
    ALL: allDonations.length,
    PENDING: allDonations.filter(d => d.status === 'PENDING').length,
    CONFIRMED: allDonations.filter(d => d.status === 'CONFIRMED').length,
    SCHEDULED: allDonations.filter(d => d.status === 'SCHEDULED').length,
    PICKED_UP: allDonations.filter(d => d.status === 'PICKED_UP').length,
    IN_TRANSIT: allDonations.filter(d => d.status === 'IN_TRANSIT').length,
    DELIVERED: allDonations.filter(d => d.status === 'DELIVERED').length,
    COMPLETED: allDonations.filter(d => d.status === 'COMPLETED').length,
  };

  const minPickupDate = new Date().toISOString().split('T')[0];

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        showNotification('Please upload an image file', 'error');
        return;
      }

      // Validate file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        showNotification('Image size must be less than 5MB', 'error');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setCompleteForm({
          ...completeForm,
          proofImage: reader.result,
          proofImagePreview: reader.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setCompleteForm({
      ...completeForm,
      proofImage: null,
      proofImagePreview: null
    });
  };

  if (loading) {
    return (
      <div className="ngo-loading">
        <div className="spinner"></div>
        <p>Loading donations...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="ngo-error">
        <div className="error-icon">⚠️</div>
        <h3>Error Loading Donations</h3>
        <p>{error}</p>
        <button onClick={loadDonations} className="retry-btn">
          🔄 Retry
        </button>
      </div>
    );
  }

  return (
    <div className="ngo-dashboard-page">
      <div className="ngo-dashboard">
        <div className="ngo-header">
          <div className="header-content">
            <div className="header-info">
              <h1>{ngoName}</h1>
              <p className="subtitle">Donation Management Dashboard</p>
              {(ngoCity || ngoState) && (
                <p className="location">📍 {ngoCity}{ngoState ? `, ${ngoState}` : ''}</p>
              )}
            </div>
            <div className="header-actions">
              <button
                className="switch-ngo-btn"
                onClick={() => window.location.href = '/ngo/select'}
                title="Switch to another NGO"
              >
                🔄 Switch NGO
              </button>

            </div>
          </div>
        </div>

        <div className="stats-summary">
          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div className="stat-info">
              <div className="stat-value">{statusCounts.ALL}</div>
              <div className="stat-label">Total Donations</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⏳</div>
            <div className="stat-info">
              <div className="stat-value">{statusCounts.PENDING + statusCounts.CONFIRMED + statusCounts.SCHEDULED}</div>
              <div className="stat-label">Pending</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🚚</div>
            <div className="stat-info">
              <div className="stat-value">{statusCounts.PICKED_UP + statusCounts.IN_TRANSIT}</div>
              <div className="stat-label">In Progress</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <div className="stat-value">{statusCounts.COMPLETED}</div>
              <div className="stat-label">Completed</div>
            </div>
          </div>
        </div>

        <div className="filter-tabs">
          {['ALL', 'PENDING', 'CONFIRMED', 'SCHEDULED', 'PICKED_UP', 'IN_TRANSIT', 'DELIVERED', 'COMPLETED'].map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`filter-tab ${filter === status ? 'active' : ''}`}
            >
              {status === 'ALL' ? 'All' : status.replace('_', ' ')}
              <span className="count">{statusCounts[status]}</span>
            </button>
          ))}
        </div>

        <div className="donations-grid">
          {donations.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📦</div>
              <h3>No donations found</h3>
              <p>
                {filter === 'ALL'
                  ? 'No donations have been assigned to your NGO yet.'
                  : `No donations with status: ${filter.replace('_', ' ')}`
                }
              </p>
            </div>
          ) : (
            donations.map(donation => (
              <div
                key={donation.id}
                className="donation-card"
                style={{ borderLeftColor: getStatusColor(donation.status) }}
              >
                <div className="donation-header">
                  <div className="donation-title">
                    <span className="donation-type">{donation.donationType}</span>
                    <h3>{getDonationItemName(donation)}</h3>
                  </div>
                  <span
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(donation.status) }}
                  >
                    {donation.status?.replace('_', ' ') || 'PENDING'}
                  </span>
                </div>

                <div className="donor-info">
                  <div className="donor-details">
                    <span className="icon">👤</span>
                    <div>
                      <p className="donor-name">{donation.donor?.name || 'Anonymous'}</p>
                      <p className="donor-phone">{donation.donor?.phone || 'N/A'}</p>
                    </div>
                  </div>
                  <div className="donor-location">
                    <span className="icon">📍</span>
                    <span>
                      {donation.donor?.city || 'Unknown'}
                      {donation.donor?.state ? `, ${donation.donor.state}` : ''}
                    </span>
                  </div>
                </div>

                <div className="donation-details">
                  <div className="detail-row">
                    <span className="detail-label">Quantity:</span>
                    <span className="detail-value">{donation.quantity || 'N/A'}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Donated:</span>
                    <span className="detail-value">{formatDate(donation.donatedDate)}</span>
                  </div>
                  {/* {donation.pickupScheduledDate && (
                    <div className="detail-row pickup-scheduled">
                      <span className="detail-label">🗓️ Pickup:</span>
                      <span className="detail-value">{formatDate(donation.pickupScheduledDate)}</span>
                    </div>
                  )}

                  {donation.completedAt && (
                    <div className="detail-row completed-date">
                      <span className="detail-label">✅ Completed:</span>
                      <span className="detail-value">{formatDate(donation.completedAt)}</span>
                    </div>
                  )} */}

                  {donation.specialInstructions && (
                    <div className="detail-row">
                      <span className="detail-label">📝 Instructions:</span>
                      <span className="detail-value">{donation.specialInstructions}</span>
                    </div>
                  )}
                </div>

                <div className="action-buttons">
                  {donation.status === 'PENDING' && (
                    <button
                      onClick={() => updateStatus(donation.id, 'CONFIRMED')}
                      className="btn-confirm"
                    >
                      ✓ Confirm Donation
                    </button>
                  )}

                  {donation.status === 'CONFIRMED' && (
                    <button
                      onClick={() => {
                        setSelectedDonation(donation);
                        setShowScheduleModal(true);
                      }}
                      className="btn-schedule"
                    >
                      📅 Schedule Pickup
                    </button>
                  )}

                  {donation.status !== 'PENDING' && donation.status !== 'CONFIRMED' && donation.status !== 'COMPLETED' && donation.status !== 'DELIVERED' && (
                    <button
                      onClick={() => updateStatus(donation.id, getNextStatus(donation.status))}
                      className="btn-next-status"
                    >
                      ✓ {getNextStatusLabel(donation.status)}
                    </button>
                  )}

                  {donation.status === 'DELIVERED' && (
                    <button
                      onClick={() => {
                        setSelectedDonation(donation);
                        setShowCompleteModal(true);
                      }}
                      className="btn-complete"
                    >
                      🎉 Complete Donation
                    </button>
                  )}

                  <button
                    onClick={() => {
                      setSelectedDonation(donation);
                      setShowDetailsModal(true);
                    }}
                    className="btn-details"
                    title="View full details"
                  >
                    👁️ Details
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Schedule Pickup Modal */}
      {showScheduleModal && selectedDonation && (
        <div className="modal-backdrop" onClick={() => setShowScheduleModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>📅 Schedule Pickup</h3>
              <button
                className="modal-close"
                onClick={() => setShowScheduleModal(false)}
              >
                ✕
              </button>
            </div>
            <div className="modal-body">
              <div className="modal-donation-info">
                <h4>{getDonationItemName(selectedDonation)}</h4>
                <p>Donor: {selectedDonation.donor?.name}</p>
                <p>Location: {selectedDonation.donor?.city}, {selectedDonation.donor?.state}</p>
              </div>

              <form onSubmit={handleSchedulePickup} className="schedule-form">
                <div className="form-group">
                  <label>Pickup Date *</label>
                  <input
                    type="date"
                    required
                    value={scheduleForm.pickupDate}
                    onChange={(e) => setScheduleForm({ ...scheduleForm, pickupDate: e.target.value })}
                    min={minPickupDate}
                  />
                </div>

                <div className="form-group">
                  <label>Pickup Time *</label>
                  <input
                    type="time"
                    required
                    value={scheduleForm.pickupTime}
                    onChange={(e) => setScheduleForm({ ...scheduleForm, pickupTime: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Special Instructions (Optional)</label>
                  <textarea
                    value={scheduleForm.specialInstructions}
                    onChange={(e) => setScheduleForm({ ...scheduleForm, specialInstructions: e.target.value })}
                    rows="3"
                    placeholder="Any special instructions for pickup..."
                  />
                </div>

                <div className="form-group">
                  <label>Internal Notes (Optional)</label>
                  <textarea
                    value={scheduleForm.ngoNotes}
                    onChange={(e) => setScheduleForm({ ...scheduleForm, ngoNotes: e.target.value })}
                    rows="2"
                    placeholder="Internal notes for your team..."
                  />
                </div>

                <div className="modal-actions">
                  <button type="submit" className="btn-primary">
                    ✓ Confirm Schedule
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowScheduleModal(false);
                      setScheduleForm({
                        pickupDate: '',
                        pickupTime: '',
                        specialInstructions: '',
                        ngoNotes: ''
                      });
                    }}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Details Modal */}
      {showDetailsModal && selectedDonation && (
        <div className="modal-backdrop" onClick={() => setShowDetailsModal(false)}>
          <div className="modal modal-large" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>📋 Donation Details</h3>
              <button
                className="modal-close"
                onClick={() => setShowDetailsModal(false)}
              >
                ✕
              </button>
            </div>
            <div className="modal-body">
              <div className="details-grid">
                <div className="detail-section">
                  <h4>Donation Information</h4>
                  <div className="detail-item">
                    <span className="label">Type:</span>
                    <span className="value">{selectedDonation.donationType}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">
                      {selectedDonation.donationType === "MONEY" ? "Amount:" : "Item:"}
                    </span>

                    <span className="value">
                      {selectedDonation.donationType === "MONEY"
                        ? `₹${selectedDonation.amount || 'N/A'}`
                        : getDonationItemName(selectedDonation)}
                    </span>
                  </div>

                  <div className="detail-item">
                    <span className="label">Quantity:</span>
                    <span className="value">{selectedDonation.quantity || 'N/A'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Status:</span>
                    <span
                      className="value status-badge-inline"
                      style={{ backgroundColor: getStatusColor(selectedDonation.status) }}
                    >
                      {selectedDonation.status?.replace('_', ' ') || 'PENDING'}
                    </span>
                  </div>
                </div>

                <div className="detail-section">
                  <h4>Donor Information</h4>
                  <div className="detail-item">
                    <span className="label">Name:</span>
                    <span className="value">{selectedDonation.donor?.name || 'Anonymous'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Phone:</span>
                    <span className="value">{selectedDonation.donor?.phone || 'N/A'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Email:</span>
                    <span className="value">{selectedDonation.donor?.email || 'N/A'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Location:</span>
                    <span className="value">
                      {selectedDonation.donor?.city || 'Unknown'}
                      {selectedDonation.donor?.state ? `, ${selectedDonation.donor.state}` : ''}
                    </span>
                  </div>
                </div>

                <div className="detail-section full-width">
  <h4>Timeline</h4>

  <div className="detail-item">
    <span className="label">Donated:</span>
    <span className="value">{formatDate(selectedDonation.donatedDate)}</span>
  </div>

  {selectedDonation.pickupScheduledDate && (
    <div className="detail-item">
      <span className="label">Scheduled Pickup:</span>
      <span className="value">{formatDate(selectedDonation.pickupScheduledDate)}</span>
    </div>
  )}

  {selectedDonation.completedAt && (
    <div className="detail-item">
      <span className="label">Completed:</span>
      <span className="value">{formatDate(selectedDonation.completedAt)}</span>
    </div>
  )}
</div>


                {(selectedDonation.specialInstructions || selectedDonation.ngoNotes) && (
                  <div className="detail-section full-width">
                    <h4>Notes & Instructions</h4>
                    {selectedDonation.specialInstructions && (
                      <div className="detail-item">
                        <span className="label">Special Instructions:</span>
                        <span className="value">{selectedDonation.specialInstructions}</span>
                      </div>
                    )}
                    {selectedDonation.ngoNotes && (
                      <div className="detail-item">
                        <span className="label">Internal Notes:</span>
                        <span className="value">{selectedDonation.ngoNotes}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="modal-actions">
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="btn-secondary"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Complete Donation Modal */}
      {showCompleteModal && selectedDonation && (
        <div className="modal-backdrop" onClick={() => setShowCompleteModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>🎉 Complete Donation</h3>
              <button
                className="modal-close"
                onClick={() => setShowCompleteModal(false)}
              >
                ✕
              </button>
            </div>
            <div className="modal-body">
              <div className="modal-donation-info">
                <h4>{getDonationItemName(selectedDonation)}</h4>
                <p>Donor: {selectedDonation.donor?.name}</p>
                <p>Type: {selectedDonation.donationType}</p>
              </div>

              <form onSubmit={handleCompleteDonation} className="schedule-form">
                <div className="form-group">
                  <label>Number of Beneficiaries Helped (Optional)</label>
                  <input
                    type="number"
                    min="1"
                    value={completeForm.beneficiariesCount}
                    onChange={(e) => setCompleteForm({ ...completeForm, beneficiariesCount: e.target.value })}
                    placeholder="e.g., 50"
                  />
                  <small>How many people benefited from this donation?</small>
                </div>

                <div className="form-group">
                  <label>Impact Description (Optional)</label>
                  <textarea
                    value={completeForm.impactDescription}
                    onChange={(e) => setCompleteForm({ ...completeForm, impactDescription: e.target.value })}
                    rows="4"
                    placeholder="Describe the impact of this donation... (e.g., 'Your food donation provided meals for 50 homeless individuals at our shelter')"
                  />
                  <small>Share the story of how this donation made a difference</small>
                </div>

                <div className="form-group">
                  <label>Upload Proof Image (Optional)</label>
                  <div className="image-upload-container">
                    {!completeForm.proofImagePreview ? (
                      <div className="upload-area">
                        <input
                          type="file"
                          id="proofImage"
                          accept="image/*"
                          onChange={handleImageUpload}
                          style={{ display: 'none' }}
                        />
                        <label htmlFor="proofImage" className="upload-label">
                          <div className="upload-icon">📷</div>
                          <div className="upload-text">Click to upload proof image</div>
                          <small className="upload-hint">JPG, PNG, GIF (Max 5MB)</small>
                        </label>
                      </div>
                    ) : (
                      <div className="image-preview-container">
                        <img 
                          src={completeForm.proofImagePreview} 
                          alt="Proof preview" 
                          className="proof-image-preview"
                        />
                        <button 
                          type="button"
                          onClick={removeImage}
                          className="remove-image-btn"
                        >
                          ✕ Remove Image
                        </button>
                      </div>
                    )}
                  </div>
                  <small>Upload a photo showing the impact of this donation</small>
                </div>

                <div className="modal-actions">
                  <button type="submit" className="btn-primary">
                    ✓ Complete & Send Email
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowCompleteModal(false);
                      setCompleteForm({
                        beneficiariesCount: '',
                        impactDescription: '',
                        proofImage: null,
                        proofImagePreview: null
                      });
                    }}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}