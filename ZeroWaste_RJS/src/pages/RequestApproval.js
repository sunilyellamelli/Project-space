import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css';

const initialRequests = [
  {
    id: 1,
    receiverName: 'Alice Receiver',
    foodRequested: 'Biryani',
    quantity: 10,
    pickupTime: '2024-06-25T18:00',
    status: 'Pending'
  },
  {
    id: 2,
    receiverName: 'Bob Receiver',
    foodRequested: 'Fried Rice',
    quantity: 5,
    pickupTime: '2024-06-25T19:00',
    status: 'Pending'
  }
];

const RequestApproval = ({ user, logout }) => {
  const [requests, setRequests] = useState(initialRequests);

  const handleAction = (id, action) => {
    setRequests(prev =>
      prev.map(req =>
        req.id === id
          ? { ...req, status: action === 'accept' ? 'Pickup Confirmed' : 'Request Declined' }
          : req
      )
    );
  };

  const getStatusBadgeClass = (status) => {
    switch (status.toLowerCase()) {
      case 'pickup confirmed':
        return 'status-confirmed';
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
          <p>Donor Dashboard</p>
        </div>
        <ul className="sidebar-nav">
          <li><Link to="/donor-dashboard">Dashboard</Link></li>
          <li><Link to="/request-approval" className="active">Request Approval</Link></li>
          <li><Link to="/profile">Profile</Link></li>
          <li><button onClick={logout} className="sidebar-logout">Logout</button></li>
        </ul>
      </div>
      {/* Main Content */}
      <div className="main-content">
        <div className="dashboard-header">
          <h1>Pickup Requests</h1>
          <p>Review and manage incoming food pickup requests</p>
        </div>
        <div className="card">
          <h2>Requests</h2>
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Receiver Name</th>
                  <th>Food Requested</th>
                  <th>Quantity</th>
                  <th>Pickup Time</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {requests.length === 0 && (
                  <tr><td colSpan="6">No requests at this time.</td></tr>
                )}
                {requests.map(req => (
                  <tr key={req.id}>
                    <td>{req.receiverName}</td>
                    <td>{req.foodRequested}</td>
                    <td>{req.quantity}</td>
                    <td>{new Date(req.pickupTime).toLocaleString()}</td>
                    <td>
                      <span className={`status-badge ${getStatusBadgeClass(req.status)}`}>{req.status}</span>
                    </td>
                    <td>
                      {req.status === 'Pending' ? (
                        <>
                          <button className="btn btn-primary" style={{marginRight:'8px'}} onClick={() => handleAction(req.id, 'accept')}>Accept</button>
                          <button className="btn btn-secondary" onClick={() => handleAction(req.id, 'decline')}>Decline</button>
                        </>
                      ) : (
                        <span style={{color:'#888'}}>No action</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestApproval; 