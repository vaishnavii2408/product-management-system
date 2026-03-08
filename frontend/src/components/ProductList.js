import React, { useState, useEffect } from 'react';
import { 
  getAllProducts, 
  deleteProduct, 
  canEditProducts, 
  canDeleteProducts,
  searchProducts 
} from '../services/api';
import ProductForm from './ProductForm';
import '../styles/Product.css';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await getAllProducts();
      if (response.data.success) {
        setProducts(response.data.data);
      }
    } catch (err) {
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (value.trim() === '') {
      fetchProducts();
      return;
    }

    try {
      const response = await searchProducts(value);
      if (response.data.success) {
        setProducts(response.data.data);
      }
    } catch (err) {
      setError('Search failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {
      const response = await deleteProduct(id);
      if (response.data.success) {
        setSuccess('Product deleted successfully');
        fetchProducts();
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete product');
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleAddNew = () => {
    setEditingProduct(null);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingProduct(null);
    fetchProducts();
  };

  const formatPrice = (price) => `$${parseFloat(price).toFixed(2)}`;
  const formatDate = (dateString) => new Date(dateString).toLocaleDateString();

  if (loading) {
    return <div className="loading">Loading products...</div>;
  }

  return (
    <div className="product-list-container">
      <div className="product-list-header">
        <h2>Products</h2>
        <div className="header-actions">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={handleSearch}
            className="search-input"
          />
          {canEditProducts() && (
            <button onClick={handleAddNew} className="btn btn-primary">
              + Add Product
            </button>
          )}
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      {showForm && (
        <ProductForm
          product={editingProduct}
          onClose={handleFormClose}
        />
      )}

      {products.length === 0 ? (
        <div className="no-products">
          <p>No products found</p>
          {canEditProducts() && (
            <button onClick={handleAddNew} className="btn btn-primary">
              Add Your First Product
            </button>
          )}
        </div>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-header">
                <h3>{product.name}</h3>
                <span className="product-category">{product.category}</span>
              </div>

              <div className="product-body">
                <p className="product-description">{product.description}</p>
                
                <div className="product-details">
                  <div className="detail-item">
                    <span className="label">Price:</span>
                    <span className="value price">{formatPrice(product.price)}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Quantity:</span>
                    <span className={`value quantity ${product.quantity < 10 ? 'low-stock' : ''}`}>
                      {product.quantity}
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Added:</span>
                    <span className="value">{formatDate(product.createdAt)}</span>
                  </div>
                </div>
              </div>

              {(canEditProducts() || canDeleteProducts()) && (
                <div className="product-actions">
                  {canEditProducts() && (
                    <button 
                      onClick={() => handleEdit(product)} 
                      className="btn btn-edit"
                    >
                      Edit
                    </button>
                  )}
                  {canDeleteProducts() && (
                    <button 
                      onClick={() => handleDelete(product.id)} 
                      className="btn btn-delete"
                    >
                      Delete
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;