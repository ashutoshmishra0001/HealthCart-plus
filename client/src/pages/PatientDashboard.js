import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Card, Button, Alert, ListGroup, Modal } from 'react-bootstrap';
// import axios from 'axios';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const PatientDashboard = () => {
  const [departments, setDepartments] = useState([]);
  const [selectedDept, setSelectedDept] = useState('');
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { user } = useAuth();

  // State for booking modal
  const [showModal, setShowModal] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const handleShowModal = (doctor) => {
    setSelectedDoctor(doctor);
    setShowModal(true);
  };
  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedDoctor(null);
    setDate('');
    setTime('');
  };

  // Fetch departments on component mount
  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const { data } = await api.get('/doctors/departments');
        setDepartments(data);
      } catch (err) {
        setError('Could not fetch departments.');
      }
    };
    fetchDepartments();
    fetchMyAppointments();
  }, []);

  // Fetch doctors when a department is selected
  useEffect(() => {
    if (selectedDept) {
      const fetchDoctors = async () => {
        try {
          const { data } = await api.get(`/doctors?department=${selectedDept}`);
          setDoctors(data);
        } catch (err) {
          setError('Could not fetch doctors.');
        }
      };
      fetchDoctors();
    } else {
      setDoctors([]);
    }
  }, [selectedDept]);

  const fetchMyAppointments = async () => {
    try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        const { data } = await api.get('/appointments/my', config);
        setAppointments(data);
    } catch (err) {
        setError('Could not fetch appointments.');
    }
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        await api.post('/appointments', {
            doctorId: selectedDoctor._id,
            date,
            time
        }, config);
        setSuccess('Appointment booked successfully!');
        fetchMyAppointments();
        handleCloseModal();
        setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
        setError('Could not book appointment.');
        setTimeout(() => setError(''), 3000);
    }
  };

  return (
    <Container>
      <h1 className="my-4">Patient Dashboard</h1>
      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}
      <Row>
        {/* Book Appointment Section */}
        <Col md={6}>
          <h3>Book a New Appointment</h3>
          <Form.Group controlId="departmentSelect">
            <Form.Label>Select Department</Form.Label>
            <Form.Control as="select" value={selectedDept} onChange={(e) => setSelectedDept(e.target.value)}>
              <option value="">-- Select Department --</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </Form.Control>
          </Form.Group>

          {doctors.length > 0 && (
            <div className="mt-4">
              <h4>Available Doctors</h4>
              {doctors.map((doctor) => (
                <Card key={doctor._id} className="mb-2">
                  <Card.Body>
                    <Card.Title>{doctor.name}</Card.Title>
                    <Card.Subtitle className="mb-2 text-muted">{doctor.department}</Card.Subtitle>
                    <Button variant="primary" onClick={() => handleShowModal(doctor)}>Book Appointment</Button>
                  </Card.Body>
                </Card>
              ))}
            </div>
          )}
        </Col>

        {/* My Appointments Section */}
        <Col md={6}>
          <h3>My Appointments</h3>
          <ListGroup>
            {appointments.length > 0 ? appointments.map(app => (
                <ListGroup.Item key={app._id}>
                    <h5>Dr. {app.doctor.name} ({app.doctor.department})</h5>
                    <p>Date: {new Date(app.date).toLocaleDateString()}</p>
                    <p>Time: {app.time}</p>
                    <p>Status: <span className="text-capitalize">{app.status}</span></p>
                </ListGroup.Item>
            )) : <p>You have no upcoming appointments.</p>}
          </ListGroup>
        </Col>
      </Row>

      {/* Booking Modal */}
      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>Book Appointment with {selectedDoctor?.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleBookingSubmit}>
            <Form.Group controlId="date">
              <Form.Label>Date</Form.Label>
              <Form.Control type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
            </Form.Group>
            <Form.Group controlId="time" className="mt-2">
              <Form.Label>Time</Form.Label>
              <Form.Control type="time" value={time} onChange={(e) => setTime(e.target.value)} required />
            </Form.Group>
            <Button variant="primary" type="submit" className="mt-3">Confirm Booking</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default PatientDashboard;