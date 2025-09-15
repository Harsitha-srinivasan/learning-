// src/pages/UserDashboard.js

import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PlusCircle, Search, User, Phone, Home, Building, Clock, CheckCircle, Mail, MessageSquare } from 'lucide-react';

// Mock Data
const mockUser = {
    name: 'Jane Doe',
    phoneNumber: '+1 (555) 123-4567',
    addresses: [
        { type: 'Home', address: '123 Main St, Anytown, USA' },
        { type: 'Office', address: '456 Business Ave, Anytown, USA' }
    ],
    totalReports: 10,
    resolvedIssues: 8
};

const mockReports = [
    { 
        id: 'RPT-001', 
        title: 'Pothole on Main Street', 
        status: 'In Progress', 
        category: 'Roads',
        history: [
            { event: 'Submitted', timestamp: '2025-09-10T10:00:00Z', note: 'Report submitted by user.' },
            { event: 'In Progress', timestamp: '2025-09-11T09:00:00Z', note: 'Assigned to Public Works Department.' }
        ]
    },
    { 
        id: 'RPT-002', 
        title: 'Broken Streetlight', 
        status: 'Resolved',
        category: 'Electrical',
        history: [
            { event: 'Submitted', timestamp: '2025-09-08T18:00:00Z', note: 'Report submitted by user.' },
            { event: 'Resolved', timestamp: '2025-09-10T11:00:00Z', note: 'The bulb has been replaced.' }
        ]
    },
    { 
        id: 'RPT-003', 
        title: 'Graffiti on Bridge Wall', 
        status: 'Pending Review',
        category: 'Sanitation',
        history: [
            { event: 'Submitted', timestamp: '2025-09-07T09:30:00Z', note: 'Report submitted by user.' },
            { event: 'Pending Review', timestamp: '2025-09-07T09:45:00Z', note: 'Report queued for review by staff.' }
        ]
    },
];

const getStatusColor = (status) => {
    switch (status) {
        case 'Resolved': return 'success';
        case 'In Progress': return 'warning';
        case 'Pending Review': return 'secondary';
        default: return 'primary';
    }
};

const getStatusIcon = (status) => {
    switch (status) {
        case 'Resolved': return <CheckCircle size={18} />;
        case 'In Progress': return <Clock size={18} />;
        case 'Pending Review': return <Clock size={18} />;
        default: return <Clock size={18} />;
    }
};

export default function UserDashboard() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="container py-5"
        >
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1 className="fw-bold">My Dashboard</h1>
                <Link to="/report" className="btn btn-primary btn-lg d-flex align-items-center">
                    <PlusCircle className="me-2" /> New Report
                </Link>
            </div>
            
            <p className="lead text-muted">Welcome, {mockUser.name}. Here is an overview of your activity.</p>
            
            <div className="row g-4 mb-5">
                {/* Profile Info Card */}
                <div className="col-md-6">
                    <motion.div
                        className="card h-100 shadow-sm"
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 400 }}
                    >
                        <div className="card-body">
                            <h5 className="card-title fw-bold d-flex align-items-center"><User className="me-2" /> My Profile</h5>
                            <hr />
                            <ul className="list-unstyled">
                                <li className="d-flex align-items-center mb-2">
                                    <Phone size={18} className="me-2 text-primary" />
                                    Phone: {mockUser.phoneNumber}
                                </li>
                                {mockUser.addresses.map((addr, index) => (
                                    <li key={index} className="d-flex align-items-center mb-2">
                                        {addr.type === 'Home' ? <Home size={18} className="me-2 text-primary" /> : <Building size={18} className="me-2 text-primary" />}
                                        {addr.type}: {addr.address}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                </div>

                {/* Stats Card */}
                <div className="col-md-6">
                    <motion.div
                        className="card h-100 shadow-sm"
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 400 }}
                    >
                        <div className="card-body">
                            <h5 className="card-title fw-bold d-flex align-items-center"><Search className="me-2" /> My Stats</h5>
                            <hr />
                            <div className="d-flex justify-content-around text-center">
                                <div>
                                    <h1 className="display-4 fw-bold text-primary">{mockUser.totalReports}</h1>
                                    <p className="text-muted mb-0">Total Reports Posted</p>
                                </div>
                                <div>
                                    <h1 className="display-4 fw-bold text-success">{mockUser.resolvedIssues}</h1>
                                    <p className="text-muted mb-0">Issues Resolved</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Reports and History Section */}
            <div className="card shadow-lg p-4 mb-5">
                <h2 className="mb-4 fw-bold d-flex align-items-center"><Clock className="me-2" /> Report History & Progress</h2>
                
                {mockReports.length > 0 ? (
                    <div className="list-group">
                        {mockReports.map((report) => (
                            <Link 
                                key={report.id} 
                                to={`/track/${report.id}`} 
                                className="list-group-item list-group-item-action d-flex flex-column"
                            >
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                    <h5 className="mb-0">{report.title}</h5>
                                    <span className={`badge bg-${getStatusColor(report.status)}`}>
                                        {report.status}
                                    </span>
                                </div>
                                <div className="d-flex flex-wrap gap-3">
                                    {report.history.map((step, index) => (
                                        <div key={index} className="d-flex align-items-center">
                                            {getStatusIcon(step.event)}
                                            <div className="ms-2">
                                                <small className="fw-bold">{step.event}:</small>
                                                <small className="text-muted d-block">{new Date(step.timestamp).toLocaleString()}</small>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center p-5">
                        <p className="lead text-muted">You haven't submitted any reports yet.</p>
                        <Link to="/report" className="btn btn-primary mt-3">
                            Start Your First Report
                        </Link>
                    </div>
                )}
            </div>

            {/* Contact Us Section */}
            <div className="card shadow-lg p-4">
                <h2 className="mb-4 fw-bold d-flex align-items-center"><MessageSquare className="me-2" /> Contact Us</h2>
                <form>
                    <div className="mb-3">
                        <label htmlFor="contactName" className="form-label">Name</label>
                        <input type="text" className="form-control" id="contactName" />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="contactEmail" className="form-label">Email address</label>
                        <input type="email" className="form-control" id="contactEmail" />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="contactMessage" className="form-label">Message</label>
                        <textarea className="form-control" id="contactMessage" rows="4"></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary">Send Message</button>
                </form>
            </div>
        </motion.div>
    );
}