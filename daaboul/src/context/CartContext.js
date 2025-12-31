import { createContext, useContext, useState, useEffect } from 'react'
import { cartAPI } from '../services/api'

const CartContext = createContext()

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }
  return context
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([])
  const [loading, setLoading] = useState(true)

  // Fetch cart items from backend on mount
  useEffect(() => {
    loadCartItems()
  }, [])

  const loadCartItems = async () => {
    try {
      setLoading(true)
      const items = await cartAPI.getAll()
      // Map backend response to frontend format
      const formattedItems = items.map(item => ({
        id: item.menu_id,
        menu_id: item.menu_id,
        title: item.title,
        name: item.title, // Keep for backward compatibility
        price: item.price,
        image: item.image,
        category: item.category,
        description: item.description,
        quantity: item.quantity
      }))
      setCartItems(formattedItems)
    } catch (error) {
      console.error('Error loading cart:', error)
      setCartItems([])
    } finally {
      setLoading(false)
    }
  }

  const addToCart = async (menuItem) => {
    try {
      const menuId = menuItem.menu_id || menuItem.id
      await cartAPI.add(menuId, 1)
      await loadCartItems() // Reload cart from backend
    } catch (error) {
      console.error('Error adding to cart:', error)
      throw error
    }
  }

  const removeFromCart = async (menuItemId) => {
    try {
      await cartAPI.remove(menuItemId)
      await loadCartItems() // Reload cart from backend
    } catch (error) {
      console.error('Error removing from cart:', error)
      throw error
    }
  }

  const updateQuantity = async (menuItemId, quantity) => {
    try {
      if (quantity <= 0) {
        await removeFromCart(menuItemId)
        return
      }
      await cartAPI.update(menuItemId, quantity)
      await loadCartItems() // Reload cart from backend
    } catch (error) {
      console.error('Error updating cart quantity:', error)
      throw error
    }
  }

  const clearCart = async () => {
    try {
      await cartAPI.clear()
      setCartItems([])
    } catch (error) {
      console.error('Error clearing cart:', error)
      throw error
    }
  }

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const getCartCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0)
  }

  const value = {
    cartItems,
    loading,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartCount,
    loadCartItems
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
