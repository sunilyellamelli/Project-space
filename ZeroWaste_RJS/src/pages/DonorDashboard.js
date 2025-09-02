import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css';

const DonorDashboard = ({ user, logout }) => {
  const [showDonationForm, setShowDonationForm] = useState(false);
  const [donations, setDonations] = useState([
    {
      id: 1,
      date: '2024-01-15',
      foodType: 'Biryani',
      quantity: '50 servings',
      status: 'Confirmed',
      category: 'Non-Veg'
    },
    {
      id: 2,
      date: '2024-01-10',
      foodType: 'Fried Rice',
      quantity: '30 servings',
      status: 'Pending',
      category: 'Veg'
    }
  ]);

  const [donationForm, setDonationForm] = useState({
    name: user?.name || '',
    contact: '',
    foodCategory: 'Veg',
    foodType: '',
    estimatedCount: '',
    quantity: '',
    expiryDate: '',
    pickupTime: '',
    location: ''
  });

  const [formErrors, setFormErrors] = useState({});

  const validateForm = () => {
    const errors = {};
    
    if (!donationForm.name.trim()) errors.name = 'Name is required';
    if (!donationForm.contact.trim()) errors.contact = 'Contact is required';
    if (!donationForm.foodType.trim()) errors.foodType = 'Food type is required';
    if (!donationForm.estimatedCount) errors.estimatedCount = 'Estimated count is required';
    if (!donationForm.quantity.trim()) errors.quantity = 'Quantity is required';
    if (!donationForm.expiryDate) errors.expiryDate = 'Expiry date is required';
    if (!donationForm.pickupTime) errors.pickupTime = 'Pickup time is required';
    if (!donationForm.location.trim()) errors.location = 'Location is required';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmitDonation = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const newDonation = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      foodType: donationForm.foodType,
      quantity: donationForm.quantity,
      status: 'Pending',
      category: donationForm.foodCategory
    };

    setDonations([newDonation, ...donations]);
    setShowDonationForm(false);
    setDonationForm({
      name: user?.name || '',
      contact: '',
      foodCategory: 'Veg',
      foodType: '',
      estimatedCount: '',
      quantity: '',
      expiryDate: '',
      pickupTime: '',
      location: ''
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setDonationForm(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status.toLowerCase()) {
      case 'confirmed':
        return 'status-confirmed';
      case 'declined':
        return 'status-declined';
      default:
        return 'status-pending';
    }
  };

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h3>ZeroWaste Connect</h3>
          <p>Donor Dashboard</p>
        </div>
        
        <ul className="sidebar-nav">
          <li><Link to="/donor-dashboard" className="active">Dashboard</Link></li>
          <li><Link to="/request-approval">Request Approval</Link></li>
          <li><Link to="/profile">Profile</Link></li>
          <li><button onClick={logout} className="sidebar-logout">Logout</button></li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <div className="dashboard-header">
          <h1>Welcome back, {user?.name}!</h1>
          <p>Manage your food donations and help reduce waste</p>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <div className="action-card" onClick={() => setShowDonationForm(true)}>
            <h3>Donate Food</h3>
            <p>List your surplus food items</p>
            <button className="btn btn-primary">+ New Donation</button>
          </div>
          
          <div className="action-card">
            <h3>Pending Requests</h3>
            <p>Review pickup requests</p>
            <Link to="/request-approval" className="btn btn-secondary">View Requests</Link>
          </div>
        </div>

        {/* Donation History */}
        <div className="card">
          <h2>Recent Donations</h2>
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Food Type</th>
                  <th>Category</th>
                  <th>Quantity</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {donations.map(donation => (
                  <tr key={donation.id}>
                    <td>{donation.date}</td>
                    <td>{donation.foodType}</td>
                    <td>{donation.category}</td>
                    <td>{donation.quantity}</td>
                    <td>
                      <span className={`status-badge ${getStatusBadgeClass(donation.status)}`}>
                        {donation.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Donation Form Modal */}
        {showDonationForm && (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-header">
                <h2>Donate Food</h2>
                <button 
                  className="modal-close"
                  onClick={() => setShowDonationForm(false)}
                >
                  ×
                </button>
              </div>
              
              <form onSubmit={handleSubmitDonation} className="modal-form">
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={donationForm.name}
                      onChange={handleInputChange}
                      className={`form-input ${formErrors.name ? 'error' : ''}`}
                    />
                    {formErrors.name && <span className="error-text">{formErrors.name}</span>}
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Contact</label>
                    <input
                      type="text"
                      name="contact"
                      value={donationForm.contact}
                      onChange={handleInputChange}
                      className={`form-input ${formErrors.contact ? 'error' : ''}`}
                    />
                    {formErrors.contact && <span className="error-text">{formErrors.contact}</span>}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Food Category</label>
                    <select
                      name="foodCategory"
                      value={donationForm.foodCategory}
                      onChange={handleInputChange}
                      className="form-select"
                    >
                      <option value="Veg">Vegetarian</option>
                      <option value="Non-Veg">Non-Vegetarian</option>
                      <option value="Snacks">Snacks</option>
                      <option value="Beverages">Beverages</option>
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Food Type</label>
                    <input
                      type="text"
                      name="foodType"
                      value={donationForm.foodType}
                      onChange={handleInputChange}
                      className={`form-input ${formErrors.foodType ? 'error' : ''}`}
                      placeholder="e.g., Biryani, Fried Rice"
                    />
                    {formErrors.foodType && <span className="error-text">{formErrors.foodType}</span>}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Estimated Count to Serve</label>
                    <input
                      type="number"
                      name="estimatedCount"
                      value={donationForm.estimatedCount}
                      onChange={handleInputChange}
                      className={`form-input ${formErrors.estimatedCount ? 'error' : ''}`}
                      placeholder="Number of people"
                    />
                    {formErrors.estimatedCount && <span className="error-text">{formErrors.estimatedCount}</span>}
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Quantity</label>
                    <input
                      type="text"
                      name="quantity"
                      value={donationForm.quantity}
                      onChange={handleInputChange}
                      className={`form-input ${formErrors.quantity ? 'error' : ''}`}
                      placeholder="e.g., 50 servings"
                    />
                    {formErrors.quantity && <span className="error-text">{formErrors.quantity}</span>}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Expiry Date</label>
                    <input
                      type="date"
                      name="expiryDate"
                      value={donationForm.expiryDate}
                      onChange={handleInputChange}
                      className={`form-input ${formErrors.expiryDate ? 'error' : ''}`}
                    />
                    {formErrors.expiryDate && <span className="error-text">{formErrors.expiryDate}</span>}
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Pickup Time</label>
                    <input
                      type="datetime-local"
                      name="pickupTime"
                      value={donationForm.pickupTime}
                      onChange={handleInputChange}
                      className={`form-input ${formErrors.pickupTime ? 'error' : ''}`}
                    />
                    {formErrors.pickupTime && <span className="error-text">{formErrors.pickupTime}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Location</label>
                  <input
                    type="text"
                    name="location"
                    value={donationForm.location}
                    onChange={handleInputChange}
                    className={`form-input ${formErrors.location ? 'error' : ''}`}
                    placeholder="Pickup address"
                  />
                  {formErrors.location && <span className="error-text">{formErrors.location}</span>}
                </div>

                <div className="modal-actions">
                  <button type="button" className="btn btn-outline" onClick={() => setShowDonationForm(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Submit Donation
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DonorDashboard; 