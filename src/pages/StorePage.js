import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import '../styles/StorePage.css';

function StorePage() {
  const { storeUrl } = useParams();
  const navigate = useNavigate();
  const [store, setStore] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  useEffect(() => {
    loadStoreData();
  }, [storeUrl]);

  const loadStoreData = async () => {
    try {
      const storeResponse = await api.storeService.getStoreByUrl(storeUrl);
      setStore(storeResponse.data);

      const productsResponse = await api.productService.getProductsByStore(storeResponse.data.id);
      setProducts(productsResponse.data);
    } catch (error) {
      console.error('Error loading store:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (product) => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      await api.cartService.addToCart({
        userId: user.id,
        productId: product.id,
        storeId: store.id,
        quantity: 1,
        price: product.price,
      });
      alert('Product added to cart!');
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Failed to add product to cart');
    }
  };

  if (loading) {
    return <div className="loading">Loading store...</div>;
  }

  if (!store) {
    return <div className="error">Store not found</div>;
  }

  return (
    <div className="store-page">
      <div className="container">
        <div className="store-header">
          {store.logoUrl && <img src={store.logoUrl} alt={store.storeName} className="store-logo-large" />}
          <div>
            <h2>{store.storeName}</h2>
            <p>{store.description}</p>
          </div>
        </div>

        <h3>Products</h3>
        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              {product.imageUrl && (
                <img src={product.imageUrl} alt={product.productName} className="product-image" />
              )}
              <h4>{product.productName}</h4>
              <p className="product-description">{product.description}</p>
              <div className="product-footer">
                <span className="product-price">${product.price}</span>
                {product.stockQuantity > 0 ? (
                  <button onClick={() => handleAddToCart(product)} className="add-to-cart-btn">
                    Add to Cart
                  </button>
                ) : (
                  <span className="out-of-stock">Out of Stock</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {products.length === 0 && (
          <div className="no-products">
            <p>No products available in this store yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default StorePage;
