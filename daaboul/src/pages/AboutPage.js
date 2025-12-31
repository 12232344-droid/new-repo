import { Container, Row, Col } from 'react-bootstrap'

export default function AboutPage() {
  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col lg={8}>
          <h1 className="display-4 fw-bold mb-4 text-center">About Our Restaurant</h1>
          
          <div className="mb-5">
            <h3 className="fw-bold mb-3">Our Story</h3>
            <p className="lead">
              Welcome to our restaurant, where culinary passion meets exquisite flavors. 
              We are dedicated to providing a memorable dining experience with every dish.
            </p>
          </div>

          <div className="mb-5">
            <h3 className="fw-bold mb-3">Our Philosophy</h3>
            <p>
              Our philosophy revolves around using the freshest, locally-sourced ingredients to craft 
              dishes that delight the senses. We believe in innovation while honoring traditional recipes.
            </p>
          </div>

          <div className="mb-5">
            <h3 className="fw-bold mb-3">Why Dine With Us?</h3>
            <Row className="g-4">
              <Col md={6}>
                <h5 className="fw-bold">🍽️ Exquisite Menu</h5>
                <p>A diverse menu crafted with passion and expertise.</p>
              </Col>
              <Col md={6}>
                <h5 className="fw-bold">✨ Premium Ingredients</h5>
                <p>Only the freshest and highest quality ingredients are used.</p>
              </Col>
              <Col md={6}>
                <h5 className="fw-bold">👨‍🍳 Talented Chefs</h5>
                <p>Our chefs bring years of experience and creativity to the kitchen.</p>
              </Col>
              <Col md={6}>
                <h5 className="fw-bold">🥂 Ambiance</h5>
                <p>Enjoy a cozy and inviting atmosphere perfect for any occasion.</p>
              </Col>
            </Row>
          </div>
        </Col>
      </Row>
    </Container>
  )
}



