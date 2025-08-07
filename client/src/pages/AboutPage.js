import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const AboutPage = () => {
  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={8}>
          <Card>
            <Card.Body>
              <Card.Title as="h2" className="text-center mb-4">About HealthCart+</Card.Title>
              <Card.Text>
                HealthCart+ was founded with a simple mission: to bridge the gap between patients and healthcare providers through technology. We believe that accessing healthcare should be simple, transparent, and efficient.
              </Card.Text>
              <Card.Text>
                Our platform allows patients to find the right doctor for their needs, schedule appointments with ease, and receive timely reminders. For doctors, HealthCart+ provides a powerful tool to manage their schedules, streamline patient communication, and focus on what they do best—providing excellent care.
              </Card.Text>
              <Card.Text>
                We are committed to building a secure, user-friendly, and reliable system that empowers both patients and doctors. Thank you for being a part of our community.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AboutPage;