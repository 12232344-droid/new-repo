import { useState, useEffect } from 'react'
import { Container, Row, Col, Button, Spinner } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { menuAPI } from '../services/api'
import MenuItemCard from '../components/MenuItemCard'

export default function HomePage() {
  const [featuredItems, setFeaturedItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadFeaturedItems()
  }, [])

  const loadFeaturedItems = async () => {
    try {
      setLoading(true)
      const items = await menuAPI.getAll()
      // Get first 3 items as featured (or all if less than 3)
      const featured = items.slice(0, 3).map(item => ({
        ...item,
        name: item.title
      }))
      setFeaturedItems(featured)
    } catch (err) {
      console.error('Error loading featured items:', err)
      setFeaturedItems([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className="hero-section text-white py-5">
        <Container>
          <Row className="align-items-center min-vh-50">
            <Col lg={6} className="text-center text-lg-start">
              <h1 className="display-3 fw-bold mb-3">Welcome to Our Restaurant!</h1>
              <p className="lead mb-4">
                Savor exquisite flavors from our curated menu
              </p>
              <div className="d-flex gap-3 justify-content-center justify-content-lg-start">
                <Button as={Link} to="/menu" variant="light" size="lg">
                  View Menu
                </Button>
                <Button as={Link} to="/about" variant="outline-light" size="lg">
                  Our Story
                </Button>
              </div>
            </Col>
            <Col lg={6} className="text-center mt-4 mt-lg-0">
              <img
                src="/images/pizza.jpg"
                alt="Delicious food"
                className="img-fluid rounded shadow"
                style={{ maxHeight: '400px', objectFit: 'cover' }}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/400x400?text=Delicious+Food'
                }}
              />
            </Col>
          </Row>
        </Container>
      </div>

      <section className="py-5 bg-light">
        <Container>
          <Row className="text-center g-4">
            <Col md={4}>
              <div className="feature-icon mb-3">🍽️</div>
              <h5 className="fw-bold">Diverse Menu</h5>
              <p className="text-muted">
                Explore a wide range of dishes from various cuisines
              </p>
            </Col>
            <Col md={4}>
              <div className="feature-icon mb-3">✨</div>
              <h5 className="fw-bold">Quality Ingredients</h5>
              <p className="text-muted">
                All our dishes are prepared with the freshest, high-quality ingredients
              </p>
            </Col>
            <Col md={4}>
              <div className="feature-icon mb-3">🚀</div>
              <h5 className="fw-bold">Fast Service</h5>
              <p className="text-muted">
                Enjoy quick and efficient service whether dining in or taking out
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold mb-3">Featured Dishes</h2>
            <p className="lead text-muted">
              Discover our chef's specials and popular menu items
            </p>
          </div>
          {loading ? (
            <div className="text-center py-5">
              <Spinner animation="border" role="status">
                <span className="visually-hidden">Loading...</span>
              </Spinner>
            </div>
          ) : featuredItems.length > 0 ? (
            <>
              <Row className="g-4">
                {featuredItems.map(item => (
                  <Col key={item.id} md={6} lg={4}>
                    <MenuItemCard item={item} />
                  </Col>
                ))}
              </Row>
              <div className="text-center mt-5">
                <Button as={Link} to="/menu" variant="primary" size="lg">
                  View Full Menu
                </Button>
              </div>
            </>
          ) : (
            <div className="text-center py-5">
              <p className="text-muted">No featured items available at the moment.</p>
              <Button as={Link} to="/menu" variant="primary" size="lg" className="mt-3">
                View Full Menu
              </Button>
            </div>
          )}
        </Container>
      </section>

      <section className="cta-section text-white py-5">
        <Container className="text-center">
          <h2 className="display-5 fw-bold mb-3">Ready to Savor the Flavors?</h2>
          <p className="lead mb-4">
            Browse our menu and order your favorite dishes today!
          </p>
          <Button as={Link} to="/menu" variant="light" size="lg">
            Explore Our Menu
          </Button>
        </Container>
      </section>
    </>
  )
}
