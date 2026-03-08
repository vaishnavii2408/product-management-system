import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser, logout } from '../services/api';
import ProductList from './ProductList';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      navigate('/login');
    } else {
      setUser(currentUser);
    }
  }, [navigate]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  const getRoleBadgeClass = () => {
    switch (user.role) {
      case 'ADMIN':
        return 'badge-admin';
      case 'MANAGER':
        return 'badge-manager';
      case 'USER':
        return 'badge-user';
      default:
        return 'badge-default';
    }
  };

  const getRoleDescription = () => {
    switch (user.role) {
      case 'ADMIN':
        return 'You have full access to all features including user management, product management, and system settings.';
      case 'MANAGER':
        return 'You can add, edit, and view products. Contact an admin for additional permissions.';
      case 'USER':
        return 'You have read-only access to view products. Contact a manager or admin for editing permissions.';
      default:
        return '';
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Product Management System</h1>
          <div className="user-info">
            <span className="username">{user.username}</span>
            <span className={`role-badge ${getRoleBadgeClass()}`}>
              {user.role}
            </span>
            <button onClick={handleLogout} className="btn btn-logout">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="welcome-section">
          <h2>Welcome, {user.username}!</h2>
          <p className="role-description">{getRoleDescription()}</p>
        </div>

        <div className="stats-cards">
          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div className="stat-content">
              <h3>Products</h3>
              <p>Manage inventory</p>
            </div>
          </div>

          {(user.role === 'ADMIN' || user.role === 'MANAGER') && (
            <div className="stat-card">
              <div className="stat-icon">➕</div>
              <div className="stat-content">
                <h3>Add Product</h3>
                <p>Create new products</p>
              </div>
            </div>
          )}

          {user.role === 'ADMIN' && (
            <div className="stat-card">
              <div className="stat-icon">👥</div>
              <div className="stat-content">
                <h3>User Management</h3>
                <p>Manage users</p>
              </div>
            </div>
          )}
        </div>

        <ProductList />
      </main>
    </div>
  );
};

export default Dashboard;