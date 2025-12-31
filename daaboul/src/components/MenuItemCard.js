import { useState } from 'react'
import { Card, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function MenuItemCard({ item }) {
  const { addToCart } = useCart()
  const [isAdding, setIsAdding] = useState(false)

  const handleAddToCart = async () => {
    try {
      setIsAdding(true)
      await addToCart(item)
      setTimeout(() => setIsAdding(false), 1000)
    } catch (error) {
      console.error('Error adding to cart:', error)
      setIsAdding(false)
    }
  }

  const itemName = item.title || item.name
  const itemImage = item.image || 'https://via.placeholder.com/300x300?text=No+Image'
  const itemDescription = item.description || ''

  return (
    <Card className="h-100 menu-item-card">
      <Link to={`/menu/${item.id}`} className="text-decoration-none">
        <Card.Img
          variant="top"
          src={itemImage}
          alt={itemName}
          style={{ height: '300px', objectFit: 'cover' }}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x300?text=No+Image'
          }}
        />
      </Link>
      <Card.Body className="d-flex flex-column">
        <Link to={`/menu/${item.id}`} className="text-decoration-none text-dark">
          <Card.Title className="fw-bold">{itemName}</Card.Title>
        </Link>
        <Card.Subtitle className="mb-2 text-muted">{item.category}</Card.Subtitle>
        <Card.Text className="text-muted small flex-grow-1">
          {itemDescription.length > 100 
            ? `${itemDescription.substring(0, 100)}...` 
            : itemDescription || 'No description available'}
        </Card.Text>
        <div className="d-flex justify-content-between align-items-center mt-auto">
          <span className="h5 mb-0 text-primary fw-bold">
            ${parseFloat(item.price || 0).toFixed(2)}
          </span>
          <Button
            variant={isAdding ? 'success' : 'primary'}
            onClick={handleAddToCart}
            disabled={isAdding}
          >
            {isAdding ? '✓ Added!' : 'Add to Cart'}
          </Button>
        </div>
      </Card.Body>
    </Card>
  )
}
