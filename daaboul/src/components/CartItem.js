import { Button, Form } from 'react-bootstrap'
import { useCart } from '../context/CartContext'

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart()

  const itemName = item.title || item.name
  const itemImage = item.image || 'https://via.placeholder.com/80x80?text=No+Image'

  return (
    <div className="d-flex align-items-center border-bottom py-3">
      <img
        src={itemImage}
        alt={itemName}
        style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }}
        className="rounded"
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/80x80?text=No+Image'
        }}
      />
      <div className="flex-grow-1 mx-3">
        <h6 className="mb-1">{itemName}</h6>
        <p className="text-muted mb-1 small">{item.category}</p>
        <p className="text-primary fw-bold mb-0">${parseFloat(item.price || 0).toFixed(2)}</p>
      </div>
      <div className="d-flex align-items-center gap-2">
        <Button
          variant="outline-secondary"
          size="sm"
          onClick={() => updateQuantity(item.menu_id || item.id, item.quantity - 1)}
        >
          -
        </Button>
        <Form.Control
          type="number"
          value={item.quantity}
          onChange={(e) => updateQuantity(item.menu_id || item.id, parseInt(e.target.value) || 1)}
          style={{ width: '60px' }}
          className="text-center"
          min="1"
        />
        <Button
          variant="outline-secondary"
          size="sm"
          onClick={() => updateQuantity(item.menu_id || item.id, item.quantity + 1)}
        >
          +
        </Button>
        <Button
          variant="outline-danger"
          size="sm"
          onClick={() => removeFromCart(item.menu_id || item.id)}
        >
          Remove
        </Button>
      </div>
    </div>
  )
}
