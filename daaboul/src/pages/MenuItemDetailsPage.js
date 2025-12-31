import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Container, Row, Col, Button, Spinner, Alert } from 'react-bootstrap'
import { menuAPI } from '../services/api'
import { useCart } from '../context/CartContext'

export default function MenuItemDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [menuItem, setMenuItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isAdding, setIsAdding] = useState(false)

  useEffect(() => {
    loadMenuItem()
  }, [id])

  const loadMenuItem = async () => {
    try {
      setLoading(true)
      setError(null)
      const item = await menuAPI.getById(id)
      // Map backend response to include 'name' for backward compatibility
      setMenuItem({ ...item, name: item.title })
    } catch (err) {
      console.error('Error loading menu item:', err)
      setError('Failed to load menu item. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = async () => {
    try {
      setIsAdding(true)
      await addToCart(menuItem)
      setTimeout(() => {
        setIsAdding(false)
        navigate('/cart')
      }, 1000)
    } catch (err) {
      console.error('Error adding to cart:', err)
      setIsAdding(false)
    }
  }

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </Container>
    )
  }

  if (error || !menuItem) {
    return (
      <Container className="py-5 text-center">
        <Alert variant="danger">{error || 'Menu item not found'}</Alert>
        <Button as={Link} to="/menu" variant="primary" className="mt-3">
          Back to Menu
        </Button>
      </Container>
    )
  }

  return (
    <Container className="py-5">
      <Button as={Link} to="/menu" variant="outline-secondary" className="mb-4">
        ← Back to Menu
      </Button>

      <Row>
        <Col md={4}>
          <div className="mb-4">
            <img
              src={menuItem.image || 'https://via.placeholder.com/400x500?text=Image+Not+Found'}
              alt={menuItem.title || menuItem.name}
              className="img-fluid rounded shadow"
              style={{ 
                width: '100%', 
                height: '500px', 
                objectFit: 'cover',
                borderRadius: '12px'
              }}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/400x500?text=Image+Not+Found'
              }}
            />
          </div>
        </Col>
        <Col md={8}>
          <h1 className="fw-bold mb-3">{menuItem.title || menuItem.name}</h1>
          <h4 className="text-muted mb-3">Category: {menuItem.category}</h4>
          <h2 className="text-primary fw-bold mb-4">${parseFloat(menuItem.price).toFixed(2)}</h2>
          <p className="lead mb-4">{menuItem.description}</p>
          
          <div className="d-flex gap-3">
            <Button
              variant={isAdding ? 'success' : 'primary'}
              size="lg"
              onClick={handleAddToCart}
              disabled={isAdding}
            >
              {isAdding ? '✓ Added to Cart!' : 'Add to Cart'}
            </Button>
            <Button
              as={Link}
              to="/cart"
              variant="outline-primary"
              size="lg"
            >
              View Cart
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  )
}
