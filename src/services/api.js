import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost';

const api = {
  // User Service
  userService: {
    register: (data) => axios.post(`${API_BASE_URL}:8081/api/users/register`, data),
    login: (data) => axios.post(`${API_BASE_URL}:8081/api/users/login`, data),
    getUser: (id) => axios.get(`${API_BASE_URL}:8081/api/users/${id}`),
  },

  // Store Service
  storeService: {
    getStoreByUrl: (storeUrl) => axios.get(`${API_BASE_URL}:8082/api/stores/url/${storeUrl}`),
    getAllStores: () => axios.get(`${API_BASE_URL}:8082/api/stores`),
  },

  // Product Service
  productService: {
    getProductsByStore: (storeId) => axios.get(`${API_BASE_URL}:8083/api/products/store/${storeId}`),
    getProduct: (id) => axios.get(`${API_BASE_URL}:8083/api/products/${id}`),
  },

  // Cart Service
  cartService: {
    addToCart: (data) => axios.post(`${API_BASE_URL}:8084/api/cart`, data),
    getCartItems: (userId) => axios.get(`${API_BASE_URL}:8084/api/cart/user/${userId}`),
    updateCartItem: (id, quantity) => axios.put(`${API_BASE_URL}:8084/api/cart/${id}?quantity=${quantity}`),
    removeCartItem: (id) => axios.delete(`${API_BASE_URL}:8084/api/cart/${id}`),
    clearCart: (userId) => axios.delete(`${API_BASE_URL}:8084/api/cart/user/${userId}`),
  },

  // Order Service
  orderService: {
    createOrder: (data) => axios.post(`${API_BASE_URL}:8085/api/orders`, data),
    getOrdersByUser: (userId) => axios.get(`${API_BASE_URL}:8085/api/orders/user/${userId}`),
    getOrder: (id) => axios.get(`${API_BASE_URL}:8085/api/orders/${id}`),
  },
};

export default api;
