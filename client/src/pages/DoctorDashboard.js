import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Alert, ListGroup, Modal, Form } from 'react-bootstrap';
// import axios from 'axios';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const DoctorDashboard = () => {
    const [appointments, setAppointments] = useState([]);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const { user } = useAuth();

    // State for rescheduling modal
    const [showModal, setShowModal] = useState(false);
    const [selectedAppt, setSelectedAppt] = useState(null);
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');

    const handleShowModal = (appt) => {
        setSelectedAppt(appt);
        setDate(new Date(appt.date).toISOString().split('T')[0]);
        setTime(appt.time);
        setShowModal(true);
    };
    const handleCloseModal = () => setShowModal(false);

    const fetchMyAppointments = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const { data } = await api.get('/appointments/my', config);
            setAppointments(data);
        } catch (err) {
            setError('Could not fetch appointments.');
        }
    };

    useEffect(() => {
        fetchMyAppointments();
    }, []);

    const handleReschedule = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await api.put(`/appointments/${selectedAppt._id}`, { date, time }, config);
            setSuccess('Appointment rescheduled successfully!');
            fetchMyAppointments();
            handleCloseModal();
        } catch (err) {
            setError('Could not reschedule appointment.');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to cancel this appointment?')) {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                await api.delete(`/appointments/${id}`, config);
                setSuccess('Appointment cancelled successfully!');
                fetchMyAppointments();
            } catch (err) {
                setError('Could not cancel appointment.');
            }
        }
    };

    const scheduledAppointments = appointments.filter(a => a.status === 'scheduled');
    const pastAppointments = appointments.filter(a => a.status !== 'scheduled');

    return (
        <Container>
            <h1 className="my-4">Doctor Dashboard</h1>
            <h4 className="mb-3">Welcome, Dr. {user.name}</h4>
            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}
            <Row>
                <Col md={12}>
                    <h3>Scheduled Appointments</h3>
                    <ListGroup>
                        {scheduledAppointments.length > 0 ? scheduledAppointments.map(appt => (
                            <ListGroup.Item key={appt._id}>
                                <h5>Patient: {appt.patient.name}</h5>
                                <p>Email: {appt.patient.email}</p>
                                <p>Date: {new Date(appt.date).toLocaleDateString()}</p>
                                <p>Time: {appt.time}</p>
                                <Button variant="info" size="sm" className="me-2" onClick={() => handleShowModal(appt)}>Reschedule</Button>
                                <Button variant="danger" size="sm" onClick={() => handleDelete(appt._id)}>Cancel</Button>
                            </ListGroup.Item>
                        )) : <p>No scheduled appointments.</p>}
                    </ListGroup>
                </Col>
                <Col md={12} className="mt-5">
                    <h3>Recent/Past Appointments</h3>
                     <ListGroup>
                        {pastAppointments.length > 0 ? pastAppointments.map(appt => (
                            <ListGroup.Item key={appt._id} variant="light">
                                <h5>Patient: {appt.patient.name}</h5>
                                <p>Date: {new Date(appt.date).toLocaleDateString()}</p>
                                <p>Status: <span className="text-capitalize">{appt.status}</span></p>
                            </ListGroup.Item>
                        )) : <p>No past appointments.</p>}
                    </ListGroup>
                </Col>
            </Row>

            {/* Reschedule Modal */}
            <Modal show={showModal} onHide={handleCloseModal}>
                <Modal.Header closeButton>
                    <Modal.Title>Reschedule Appointment</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={handleReschedule}>
                        <Form.Group controlId="date">
                            <Form.Label>New Date</Form.Label>
                            <Form.Control type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
                        </Form.Group>
                        <Form.Group controlId="time" className="mt-2">
                            <Form.Label>New Time</Form.Label>
                            <Form.Control type="time" value={time} onChange={(e) => setTime(e.target.value)} required />
                        </Form.Group>
                        <Button variant="primary" type="submit" className="mt-3">Confirm Reschedule</Button>
                    </Form>
                </Modal.Body>
            </Modal>
        </Container>
    );
};

export default DoctorDashboard;