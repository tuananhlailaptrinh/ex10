import React, { useState } from 'react';
import { Navbar, Nav, Container, Button, Row, Col, Card, Form } from 'react-bootstrap';
import './App.css'; // Optional: for custom styling if needed

function Header({ siteName }) {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" fixed="top">
      <Container>
        <Navbar.Brand href="#home">
          <span className="logo-icon me-2">✦</span>
          {siteName}
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#features">Features</Nav.Link>
            <Nav.Link href="#contact">Contact</Nav.Link>
          </Nav>
          <Button variant="primary">Get Started</Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

function Hero() {
  return (
    <div id="home" className="bg-light p-5 rounded-lg mb-5 mt-5 text-center hero-section">
      <Container>
        <span className="badge bg-secondary mb-3 px-3 py-2 rounded-pill">Next-Generation UI Library</span>
        <h1 className="display-4 fw-bold">
          Build Stunning Interfaces <span className="text-primary">In Seconds</span>
        </h1>
        <p className="lead mx-auto text-muted mb-4" style={{ maxWidth: '700px' }}>
          A fully responsive, highly interactive, and developer-friendly design system crafted for modern React applications. Empower your workflow with components that inspire.
        </p>
        <div>
          <Button variant="primary" size="lg" className="me-3" href="#features">
            Explore Features
          </Button>
          <Button variant="outline-secondary" size="lg">View Documentation</Button>
        </div>
      </Container>
    </div>
  );
}

function Features() {
  const featuresList = [
    {
      icon: '⚡',
      title: 'Ultra Fast',
      description: 'Zero-runtime styles, code-splitting ready, optimized for Vite and modern bundlers.',
    },
    {
      icon: '🎨',
      title: 'Dynamic Styling',
      description: 'Fully customizable color spaces using native CSS variables and dark mode defaults.',
    },
    {
      icon: '📱',
      title: 'Fully Responsive',
      description: 'Adapts seamlessly to mobile, tablet, and desktop screens with CSS Grid systems.',
    },
    {
      icon: '🧩',
      title: 'Modular Layouts',
      description: 'Built on clean atomic principles. Import only the leaf nodes you need.',
    },
  ];

  return (
    <Container id="features" className="py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold">Designed for Developers</h2>
        <p className="text-muted">Everything you need to create fast, aesthetic web applications.</p>
      </div>
      <Row className="g-4">
        {featuresList.map((feat, idx) => (
          <Col md={6} lg={3} key={idx}>
            <Card className="h-100 shadow-sm border-0">
              <Card.Body className="text-center">
                <div className="display-4 mb-3">{feat.icon}</div>
                <Card.Title className="fw-bold">{feat.title}</Card.Title>
                <Card.Text className="text-muted">{feat.description}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
      setEmail('');
    }
  };

  return (
    <div id="contact" className="bg-light py-5">
      <Container>
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <Card className="shadow border-0 p-4">
              <Card.Body className="text-center">
                <h2 className="fw-bold mb-3">Stay Updated</h2>
                <p className="text-muted mb-4">
                  Subscribe to our newsletter for latest releases, design guidelines, and framework updates.
                </p>
                
                {submitted ? (
                  <div className="alert alert-success" role="alert">
                    ✓ Thank you! You have subscribed successfully.
                  </div>
                ) : (
                  <Form onSubmit={handleSubmit} className="d-flex flex-column flex-md-row gap-2">
                    <Form.Control
                      type="email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="flex-grow-1"
                    />
                    <Button variant="primary" type="submit">
                      Subscribe
                    </Button>
                  </Form>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

function Footer({ siteName }) {
  return (
    <footer className="bg-dark text-light py-5 mt-5">
      <Container>
        <Row className="gy-4">
          <Col lg={4}>
            <h5 className="text-white mb-3">
              <span className="logo-icon me-2">✦</span>
              {siteName}
            </h5>
            <p className="text-secondary">
              Empowering developers to build better web experiences faster and more efficiently.
            </p>
          </Col>
          <Col sm={6} lg={4}>
            <h5 className="text-white mb-3">Product</h5>
            <ul className="list-unstyled d-flex flex-column gap-2">
              <li><a href="#features" className="text-secondary text-decoration-none">Features</a></li>
              <li><a href="#pricing" className="text-secondary text-decoration-none">Pricing</a></li>
              <li><a href="#releases" className="text-secondary text-decoration-none">Releases</a></li>
            </ul>
          </Col>
          <Col sm={6} lg={4}>
            <h5 className="text-white mb-3">Resources</h5>
            <ul className="list-unstyled d-flex flex-column gap-2">
              <li><a href="#docs" className="text-secondary text-decoration-none">Documentation</a></li>
              <li><a href="#guides" className="text-secondary text-decoration-none">Guides</a></li>
              <li><a href="#community" className="text-secondary text-decoration-none">Community</a></li>
            </ul>
          </Col>
        </Row>
        <hr className="my-4 border-secondary" />
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
          <p className="text-secondary mb-0">© {new Date().getFullYear()} {siteName}. All rights reserved.</p>
          <div className="d-flex gap-3 mt-3 mt-md-0">
            <span className="text-secondary" style={{cursor: 'pointer'}}>Twitter</span>
            <span className="text-secondary" style={{cursor: 'pointer'}}>GitHub</span>
            <span className="text-secondary" style={{cursor: 'pointer'}}>Discord</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}

function App() {
  return (
    <div className="app-container">
      <Header siteName="Quantum.io" />
      <main className="pt-5 mt-4">
        <Hero />
        <Features />
        <Contact />
      </main>
      <Footer siteName="Quantum.io" />
    </div>
  );
}

export default App;
