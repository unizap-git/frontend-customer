import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import '../styles/HomePage.css';

function HomePage() {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStores();
  }, []);

  const loadStores = async () => {
    try {
      const response = await api.storeService.getAllStores();
      setStores(response.data);
    } catch (error) {
      console.error('Error loading stores:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading stores...</div>;
  }

  return (
    <div className="home-page">
      <div className="container">
        <h2>Browse Stores</h2>
        <div className="stores-grid">
          {stores.map((store) => (
            <Link key={store.id} to={`/store/${store.storeUrl}`} className="store-card">
              {store.logoUrl && (
                <img src={store.logoUrl} alt={store.storeName} className="store-logo" />
              )}
              <h3>{store.storeName}</h3>
              <p>{store.description}</p>
            </Link>
          ))}
        </div>
        {stores.length === 0 && (
          <div className="no-stores">
            <p>No stores available yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default HomePage;
