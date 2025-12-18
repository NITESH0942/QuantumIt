import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUserData, clearUserData } from '../utils/auth';
import './DataTable.css';

const DataTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const itemsPerPage = 5;

  // Sample user data for the table
  const sampleUsers = [
    {
      id: 1,
      name: 'Michael Holz',
      avatar: '👨',
      dateCreated: '04/10/2013',
      role: 'Admin',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Paula Wilson',
      avatar: '👩',
      dateCreated: '05/08/2014',
      role: 'Publisher',
      status: 'Active'
    },
    {
      id: 3,
      name: 'Antonio Moreno',
      avatar: '👨',
      dateCreated: '11/05/2015',
      role: 'Publisher',
      status: 'Suspended'
    },
    {
      id: 4,
      name: 'Mary Saveley',
      avatar: '👩',
      dateCreated: '06/09/2016',
      role: 'Reviewer',
      status: 'Active'
    },
    {
      id: 5,
      name: 'Martin Sommer',
      avatar: '👨',
      dateCreated: '12/08/2017',
      role: 'Moderator',
      status: 'Inactive'
    },
    {
      id: 6,
      name: 'John Doe',
      avatar: '👨',
      dateCreated: '15/03/2018',
      role: 'Admin',
      status: 'Active'
    },
    {
      id: 7,
      name: 'Jane Smith',
      avatar: '👩',
      dateCreated: '22/07/2019',
      role: 'Publisher',
      status: 'Active'
    },
    {
      id: 8,
      name: 'Robert Johnson',
      avatar: '👨',
      dateCreated: '10/11/2020',
      role: 'Reviewer',
      status: 'Inactive'
    },
    {
      id: 9,
      name: 'Emily Davis',
      avatar: '👩',
      dateCreated: '05/02/2021',
      role: 'Moderator',
      status: 'Active'
    },
    {
      id: 10,
      name: 'David Brown',
      avatar: '👨',
      dateCreated: '18/09/2022',
      role: 'Admin',
      status: 'Suspended'
    }
  ];

  useEffect(() => {
    const userData = getUserData();
    if (!userData) {
      navigate('/login');
    } else {
      setUser(userData);
    }
  }, [navigate]);

  const handleLogout = () => {
    clearUserData();
    navigate('/login');
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'Active':
        return 'status-active';
      case 'Suspended':
        return 'status-suspended';
      case 'Inactive':
        return 'status-inactive';
      default:
        return '';
    }
  };

  const totalPages = Math.ceil(sampleUsers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentUsers = sampleUsers.slice(startIndex, endIndex);

  if (!user) {
    return null;
  }

  return (
    <div className="data-table-container">
      <div className="table-header">
        <h1>User Management</h1>
        <div className="header-actions">
          <span className="welcome-text">Welcome, {user.name}</span>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Date Created</th>
              <th>Role</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {currentUsers.map((user, index) => (
              <tr key={user.id}>
                <td>{startIndex + index + 1}</td>
                <td>
                  <div className="user-cell">
                    <span className="user-avatar">{user.avatar}</span>
                    <span className="user-name">{user.name}</span>
                  </div>
                </td>
                <td>{user.dateCreated}</td>
                <td>{user.role}</td>
                <td>
                  <span className={`status-badge ${getStatusClass(user.status)}`}>
                    <span className="status-dot"></span>
                    {user.status}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="action-btn edit-btn" title="Edit">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                      </svg>
                    </button>
                    <button className="action-btn delete-btn" title="Delete">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="table-footer">
        <div className="pagination-info">
          Showing {startIndex + 1} to {Math.min(endIndex, sampleUsers.length)} of {sampleUsers.length} entries
        </div>
        <div className="pagination">
          <button
            className="pagination-btn"
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button
              key={page}
              className={`pagination-btn ${currentPage === page ? 'active' : ''}`}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>
          ))}
          <button
            className="pagination-btn"
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default DataTable;

