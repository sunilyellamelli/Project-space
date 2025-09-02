import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css';

const mockDonors = [
  { id: 1, name: 'John Donor', email: 'donor@example.com', contact: '9876543210' },
  { id: 2, name: 'Jane Donor', email: 'jane@donor.com', contact: '9123456780' }
];
const mockReceivers = [
  { id: 1, name: 'Alice Receiver', email: 'alice@receiver.com', contact: '9988776655' },
  { id: 2, name: 'Bob Receiver', email: 'bob@receiver.com', contact: '8877665544' }
];
const mockDonations = [
  { id: 1, donor: 'John Donor', foodType: 'Biryani', category: 'Non-Veg', quantity: '50 servings', date: '2024-06-20', status: 'Confirmed' },
  { id: 2, donor: 'Jane Donor', foodType: 'Samosa', category: 'Snacks', quantity: '30 pieces', date: '2024-06-18', status: 'Pending' }
];
const mockRequests = [
  { id: 1, receiver: 'Alice Receiver', food: 'Biryani', quantity: 10, pickupTime: '2024-06-21T18:00', status: 'Pickup Confirmed' },
  { id: 2, receiver: 'Bob Receiver', food: 'Samosa', quantity: 5, pickupTime: '2024-06-19T15:00', status: 'Request Declined' }
];

const AdminDashboard = ({ user, logout }) => {
  const [tab, setTab] = useState('donors');

  const getStatusBadgeClass = (status) => {
    switch (status.toLowerCase()) {
      case 'confirmed':
      case 'pickup confirmed':
        return 'status-confirmed';
      case 'declined':
      case 'request declined':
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
          <p>Admin Dashboard</p>
        </div>
        <ul className="sidebar-nav">
          <li><a href="#" className="active">Dashboard</a></li>
          <li><Link to="/profile">Profile</Link></li>
          <li><button onClick={logout} className="sidebar-logout">Logout</button></li>
        </ul>
      </div>
      {/* Main Content */}
      <div className="main-content">
        <div className="dashboard-header">
          <h1>Welcome, {user?.name}!</h1>
          <p>Monitor all activity on ZeroWaste Connect</p>
        </div>
        <div className="card">
          <div className="admin-tabs flex flex-between mb-20">
            <button className={`btn ${tab==='donors' ? 'btn-primary' : 'btn-outline'}`} onClick={()=>setTab('donors')}>Donors</button>
            <button className={`btn ${tab==='receivers' ? 'btn-primary' : 'btn-outline'}`} onClick={()=>setTab('receivers')}>Receivers</button>
            <button className={`btn ${tab==='donations' ? 'btn-primary' : 'btn-outline'}`} onClick={()=>setTab('donations')}>Donations</button>
            <button className={`btn ${tab==='requests' ? 'btn-primary' : 'btn-outline'}`} onClick={()=>setTab('requests')}>Pickup Requests</button>
          </div>
          {tab === 'donors' && (
            <div className="table-container">
              <h2>All Donors</h2>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Contact</th>
                  </tr>
                </thead>
                <tbody>
                  {mockDonors.map(donor => (
                    <tr key={donor.id}>
                      <td>{donor.name}</td>
                      <td>{donor.email}</td>
                      <td>{donor.contact}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {tab === 'receivers' && (
            <div className="table-container">
              <h2>All Receivers</h2>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Contact</th>
                  </tr>
                </thead>
                <tbody>
                  {mockReceivers.map(receiver => (
                    <tr key={receiver.id}>
                      <td>{receiver.name}</td>
                      <td>{receiver.email}</td>
                      <td>{receiver.contact}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {tab === 'donations' && (
            <div className="table-container">
              <h2>All Donations</h2>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Donor</th>
                    <th>Food Type</th>
                    <th>Category</th>
                    <th>Quantity</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {mockDonations.map(donation => (
                    <tr key={donation.id}>
                      <td>{donation.donor}</td>
                      <td>{donation.foodType}</td>
                      <td>{donation.category}</td>
                      <td>{donation.quantity}</td>
                      <td>{donation.date}</td>
                      <td><span className={`status-badge ${getStatusBadgeClass(donation.status)}`}>{donation.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {tab === 'requests' && (
            <div className="table-container">
              <h2>All Pickup Requests</h2>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Receiver</th>
                    <th>Food</th>
                    <th>Quantity</th>
                    <th>Pickup Time</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {mockRequests.map(req => (
                    <tr key={req.id}>
                      <td>{req.receiver}</td>
                      <td>{req.food}</td>
                      <td>{req.quantity}</td>
                      <td>{new Date(req.pickupTime).toLocaleString()}</td>
                      <td><span className={`status-badge ${getStatusBadgeClass(req.status)}`}>{req.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard; 