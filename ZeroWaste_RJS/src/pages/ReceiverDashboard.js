import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css';

const mockFoodList = [
  {
    id: 1,
    donorName: 'John Donor',
    contact: '9876543210',
    foodCategory: 'Veg',
    foodType: 'Fried Rice',
    estimatedCount: 30,
    quantity: 30,
    expiryDate: '2024-06-30',
    pickupTime: '2024-06-25T18:00',
    location: 'Green Street, City Center',
    available: 30
  },
  {
    id: 2,
    donorName: 'Jane Donor',
    contact: '9123456780',
    foodCategory: 'Snacks',
    foodType: 'Samosa',
    estimatedCount: 50,
    quantity: 50,
    expiryDate: '2024-06-28',
    pickupTime: '2024-06-25T15:00',
    location: 'Orange Avenue, Downtown',
    available: 50
  }
];

const ReceiverDashboard = ({ user, logout }) => {
  const [filters, setFilters] = useState({
    location: '',
    foodCategory: '',
    foodType: '',
    quantity: '',
    count: ''
  });
  const [foodList, setFoodList] = useState(mockFoodList);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [selectedFood, setSelectedFood] = useState(null);
  const [requestForm, setRequestForm] = useState({
    name: user?.name || '',
    contact: '',
    pickupTime: '',
    quantityNeeded: '',
    specialInstructions: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [requestHistory, setRequestHistory] = useState([]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const filteredFood = foodList.filter(food => {
    return (
      (!filters.location || food.location.toLowerCase().includes(filters.location.toLowerCase())) &&
      (!filters.foodCategory || food.foodCategory === filters.foodCategory) &&
      (!filters.foodType || food.foodType.toLowerCase().includes(filters.foodType.toLowerCase())) &&
      (!filters.quantity || food.quantity >= Number(filters.quantity)) &&
      (!filters.count || food.estimatedCount >= Number(filters.count))
    );
  });

  const openRequestModal = (food) => {
    setSelectedFood(food);
    setShowRequestModal(true);
    setRequestForm({
      name: user?.name || '',
      contact: '',
      pickupTime: '',
      quantityNeeded: '',
      specialInstructions: ''
    });
    setFormErrors({});
  };

  const validateRequestForm = () => {
    const errors = {};
    if (!requestForm.name.trim()) errors.name = 'Name is required';
    if (!requestForm.contact.trim()) errors.contact = 'Contact is required';
    if (!requestForm.pickupTime) errors.pickupTime = 'Pickup time is required';
    if (!requestForm.quantityNeeded) errors.quantityNeeded = 'Quantity needed is required';
    else if (Number(requestForm.quantityNeeded) > selectedFood.available) errors.quantityNeeded = 'Cannot request more than available';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleRequestChange = (e) => {
    const { name, value } = e.target;
    setRequestForm(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmitRequest = (e) => {
    e.preventDefault();
    if (!validateRequestForm()) return;
    setRequestHistory([
      {
        ...requestForm,
        donorName: selectedFood.donorName,
        foodType: selectedFood.foodType,
        status: 'Pending',
        id: Date.now()
      },
      ...requestHistory
    ]);
    setShowRequestModal(false);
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
          <p>Receiver Dashboard</p>
        </div>
        <ul className="sidebar-nav">
          <li><Link to="/receiver-dashboard" className="active">Dashboard</Link></li>
          <li><a href="#available-food">Available Food</a></li>
          <li><a href="#history">History</a></li>
          <li><Link to="/profile">Profile</Link></li>
          <li><button onClick={logout} className="sidebar-logout">Logout</button></li>
        </ul>
      </div>
      {/* Main Content */}
      <div className="main-content">
        <div className="dashboard-header">
          <h1>Welcome, {user?.name}!</h1>
          <p>Find and request surplus food from local donors</p>
        </div>
        {/* Filters */}
        <div className="card mb-20">
          <h2>Filter Available Food</h2>
          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">Location</label>
              <input type="text" name="location" value={filters.location} onChange={handleFilterChange} className="form-input" placeholder="Enter location" />
            </div>
            <div className="form-group">
              <label className="form-label">Food Category</label>
              <select name="foodCategory" value={filters.foodCategory} onChange={handleFilterChange} className="form-select">
                <option value="">All</option>
                <option value="Veg">Vegetarian</option>
                <option value="Non-Veg">Non-Vegetarian</option>
                <option value="Snacks">Snacks</option>
                <option value="Beverages">Beverages</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Food Type</label>
              <input type="text" name="foodType" value={filters.foodType} onChange={handleFilterChange} className="form-input" placeholder="e.g., Biryani" />
            </div>
            <div className="form-group">
              <label className="form-label">Min Quantity</label>
              <input type="number" name="quantity" value={filters.quantity} onChange={handleFilterChange} className="form-input" placeholder="e.g., 10" />
            </div>
            <div className="form-group">
              <label className="form-label">Min Count to Serve</label>
              <input type="number" name="count" value={filters.count} onChange={handleFilterChange} className="form-input" placeholder="e.g., 5" />
            </div>
          </div>
        </div>
        {/* Food Listing */}
        <section id="available-food">
          <h2>Available Food</h2>
          <div className="grid grid-2">
            {filteredFood.length === 0 && <div>No food available matching your filters.</div>}
            {filteredFood.map(food => (
              <div className="card" key={food.id}>
                <h3>{food.foodType} <span className="status-badge status-confirmed" style={{fontSize:'10px',marginLeft:'8px'}}>{food.foodCategory}</span></h3>
                <p><strong>Donor:</strong> {food.donorName}</p>
                <p><strong>Location:</strong> {food.location}</p>
                <p><strong>Available:</strong> {food.available} servings</p>
                <p><strong>Pickup Time:</strong> {new Date(food.pickupTime).toLocaleString()}</p>
                <button className="btn btn-primary mt-20" onClick={() => openRequestModal(food)}>Request Pickup</button>
              </div>
            ))}
          </div>
        </section>
        {/* Request History */}
        <section id="history" className="mt-20">
          <h2>Request History</h2>
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Food Type</th>
                  <th>Donor</th>
                  <th>Quantity</th>
                  <th>Pickup Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {requestHistory.length === 0 && (
                  <tr><td colSpan="5">No requests yet.</td></tr>
                )}
                {requestHistory.map(req => (
                  <tr key={req.id}>
                    <td>{req.foodType}</td>
                    <td>{req.donorName}</td>
                    <td>{req.quantityNeeded}</td>
                    <td>{req.pickupTime ? new Date(req.pickupTime).toLocaleString() : ''}</td>
                    <td><span className={`status-badge ${getStatusBadgeClass(req.status)}`}>{req.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        {/* Request Modal */}
        {showRequestModal && selectedFood && (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-header">
                <h2>Request Pickup</h2>
                <button className="modal-close" onClick={() => setShowRequestModal(false)}>×</button>
              </div>
              <form onSubmit={handleSubmitRequest} className="modal-form">
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Name</label>
                    <input type="text" name="name" value={requestForm.name} onChange={handleRequestChange} className={`form-input ${formErrors.name ? 'error' : ''}`} />
                    {formErrors.name && <span className="error-text">{formErrors.name}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Contact</label>
                    <input type="text" name="contact" value={requestForm.contact} onChange={handleRequestChange} className={`form-input ${formErrors.contact ? 'error' : ''}`} />
                    {formErrors.contact && <span className="error-text">{formErrors.contact}</span>}
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Pickup Time</label>
                    <input type="datetime-local" name="pickupTime" value={requestForm.pickupTime} onChange={handleRequestChange} className={`form-input ${formErrors.pickupTime ? 'error' : ''}`} />
                    {formErrors.pickupTime && <span className="error-text">{formErrors.pickupTime}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Quantity Needed</label>
                    <input type="number" name="quantityNeeded" value={requestForm.quantityNeeded} onChange={handleRequestChange} className={`form-input ${formErrors.quantityNeeded ? 'error' : ''}`} min="1" max={selectedFood.available} />
                    {formErrors.quantityNeeded && <span className="error-text">{formErrors.quantityNeeded}</span>}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Special Instructions</label>
                  <textarea name="specialInstructions" value={requestForm.specialInstructions} onChange={handleRequestChange} className="form-input" placeholder="Any special instructions for pickup" />
                </div>
                <div className="form-group">
                  <label className="form-label">Donor Info</label>
                  <input type="text" value={`${selectedFood.donorName} (${selectedFood.contact})`} className="form-input" disabled />
                </div>
                <div className="modal-actions">
                  <button type="button" className="btn btn-outline" onClick={() => setShowRequestModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">Submit Request</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReceiverDashboard; 