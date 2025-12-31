const API_BASE_URL = 'http://localhost:5001/api';

// Menu API
export const menuAPI = {
  getAll: async (category = null, search = null) => {
    let url = `${API_BASE_URL}/menu`;
    const params = new URLSearchParams();
    if (category) params.append('category', category);
    if (search) params.append('search', search);
    if (params.toString()) url += `?${params.toString()}`;
    
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch menu items');
    return response.json();
  },

  getById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/menu/${id}`);
    if (!response.ok) throw new Error('Failed to fetch menu item');
    return response.json();
  }
};

// Cart API
export const cartAPI = {
  getAll: async () => {
    const response = await fetch(`${API_BASE_URL}/cart`);
    if (!response.ok) throw new Error('Failed to fetch cart items');
    return response.json();
  },

  add: async (menuId, quantity = 1) => {
    const response = await fetch(`${API_BASE_URL}/cart/add`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ menuId, quantity })
    });
    if (!response.ok) throw new Error('Failed to add item to cart');
    return response.json();
  },

  update: async (menuId, quantity) => {
    const response = await fetch(`${API_BASE_URL}/cart/update`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ menuId, quantity })
    });
    if (!response.ok) throw new Error('Failed to update cart item');
    return response.json();
  },

  remove: async (menuId) => {
    const response = await fetch(`${API_BASE_URL}/cart/remove/${menuId}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Failed to remove item from cart');
    return response.json();
  },

  clear: async () => {
    const response = await fetch(`${API_BASE_URL}/cart/clear`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Failed to clear cart');
    return response.json();
  }
};

// Orders API
export const ordersAPI = {
  getAll: async () => {
    const response = await fetch(`${API_BASE_URL}/orders`);
    if (!response.ok) throw new Error('Failed to fetch orders');
    return response.json();
  },

  getById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/orders/${id}`);
    if (!response.ok) throw new Error('Failed to fetch order');
    return response.json();
  },

  create: async (shippingAddress, paymentMethod, cartItems) => {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        shippingAddress,
        paymentMethod,
        cartItems: cartItems.map(item => ({
          menu_id: item.menu_id || item.id,
          quantity: item.quantity
        }))
      })
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create order');
    }
    return response.json();
  }
};

