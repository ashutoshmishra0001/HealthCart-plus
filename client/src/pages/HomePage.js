import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <Container className="text-center mt-5">
      <Row className="justify-content-center">
        <Col md={8}>
          <h1 className="display-4">Welcome to HealthCart+</h1>
          <p className="lead">Your health, our priority. Seamlessly schedule appointments with top doctors.</p>
          <hr className="my-4" />
          <p>Whether you are a patient seeking care or a doctor managing your schedule, we have you covered.</p>
          <Link to="/signup">
            <Button variant="primary" size="lg">Get Started</Button>
          </Link>
        </Col>
      </Row>
      <Row className="mt-5">
        <Col md={6}>
          <Card className="h-100">
            <Card.Body>
              <Card.Title>For Patients</Card.Title>
              <Card.Text>
                Find doctors by specialty, view their profiles, and book an appointment in just a few clicks. Your health journey starts here.
              </Card.Text>
              <Link to="/signup">
                <Button variant="outline-primary">Sign Up as a Patient</Button>
              </Link>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card className="h-100">
            <Card.Body>
              <Card.Title>For Doctors</Card.Title>
              <Card.Text>
                Manage your appointments, view your schedule, and connect with your patients efficiently. Join our network of trusted professionals.
              </Card.Text>
              <Link to="/signup">
                <Button variant="outline-secondary">Register as a Doctor</Button>
              </Link>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default HomePage;