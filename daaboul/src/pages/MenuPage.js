import { useState, useMemo, useEffect } from 'react'
import { Container, Row, Col, Spinner, Alert } from 'react-bootstrap'
import { menuAPI } from '../services/api'
import MenuItemCard from '../components/MenuItemCard'
import SearchBar from '../components/SearchBar'

export default function MenuPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [menuItems, setMenuItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadMenuItems()
  }, [])

  const loadMenuItems = async () => {
    try {
      setLoading(true)
      setError(null)
      const items = await menuAPI.getAll()
      // Map backend response to include 'name' for backward compatibility
      const formattedItems = items.map(item => ({
        ...item,
        name: item.title
      }))
      setMenuItems(formattedItems)
    } catch (err) {
      console.error('Error loading menu items:', err)
      setError('Failed to load menu items. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  const filteredMenuItems = useMemo(() => {
    if (!searchTerm.trim()) return menuItems
    
    const term = searchTerm.toLowerCase()
    return menuItems.filter(item =>
      item.title?.toLowerCase().includes(term) ||
      item.name?.toLowerCase().includes(term) ||
      item.category?.toLowerCase().includes(term) ||
      item.description?.toLowerCase().includes(term)
    )
  }, [searchTerm, menuItems])

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </Container>
    )
  }

  if (error) {
    return (
      <Container className="py-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    )
  }

  return (
    <Container className="py-5">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold mb-3">Our Delicious Menu</h1>
        <p className="lead text-muted">
          Explore a wide variety of culinary delights
        </p>
      </div>

      <SearchBar
        value={searchTerm}
        onChange={setSearchTerm}
        placeholder="Search by name or category..."
      />

      {filteredMenuItems.length > 0 ? (
        <>
          <p className="text-muted mb-4">
            Showing {filteredMenuItems.length} {filteredMenuItems.length === 1 ? 'item' : 'items'}
          </p>
          <Row className="g-4">
            {filteredMenuItems.map(item => (
              <Col key={item.id} md={6} lg={4} xl={3}>
                <MenuItemCard item={item} />
              </Col>
            ))}
          </Row>
        </>
      ) : (
        <div className="text-center py-5">
          <h3 className="text-muted">No menu items found</h3>
          <p className="text-muted">Try adjusting your search term</p>
        </div>
      )}
    </Container>
  )
}
