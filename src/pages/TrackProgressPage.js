// src/pages/TrackProgressPage.js

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Clock, CheckCircle, UploadCloud, ArrowLeft, Loader } from 'lucide-react';

const mockReportData = {
    'RPT-001': {
        title: 'Pothole on Main Street',
        description: 'Large pothole on the northbound lane. It\'s a significant hazard for cars and cyclists.',
        date: '2025-09-10',
        location: 'Main Street, near City Hall',
        photo: 'https://via.placeholder.com/600x400?text=Report+Photo+-+Pothole',
        statusHistory: [
            { status: 'Submitted', timestamp: '2025-09-10T10:00:00Z', note: 'Report submitted by user.' },
            { status: 'Pending Review', timestamp: '2025-09-10T10:15:00Z', note: 'Report queued for review by city staff.' },
            { status: 'In Progress', timestamp: '2025-09-11T09:00:00Z', note: 'Assigned to Public Works Department. A team is dispatched.' },
            { status: 'Resolved', timestamp: '2025-09-15T14:30:00Z', note: 'Pothole has been filled and the area is safe. Photo evidence uploaded.' },
        ],
    },
    'RPT-002': {
        title: 'Broken Streetlight',
        description: 'The streetlight at the park entrance is flickering and appears to be non-functional.',
        date: '2025-09-08',
        location: 'City Park, near the main gate',
        photo: 'https://via.placeholder.com/600x400?text=Report+Photo+-+Streetlight',
        statusHistory: [
            { status: 'Submitted', timestamp: '2025-09-08T18:00:00Z', note: 'Report submitted by user.' },
            { status: 'Pending Review', timestamp: '2025-09-08T18:10:00Z', note: 'Report queued for review.' },
            { status: 'Resolved', timestamp: '2025-09-10T11:00:00Z', note: 'The bulb has been replaced by the Electrical Department.' },
        ],
    },
};

const getStatusColor = (status) => {
    switch (status) {
        case 'Resolved': return 'text-success';
        case 'In Progress': return 'text-warning';
        case 'Submitted': return 'text-primary';
        case 'Pending Review': return 'text-secondary';
        default: return 'text-dark';
    }
};

const getStatusIcon = (status) => {
    switch (status) {
        case 'Resolved': return <CheckCircle />;
        case 'In Progress': return <Loader />;
        default: return <Clock />;
    }
};

export default function TrackProgressPage() {
    const { reportId } = useParams();
    const navigate = useNavigate();
    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // In a real app, this is where you'd make an API call
        // const fetchReport = async () => { ... }
        setTimeout(() => {
            const data = mockReportData[reportId];
            if (data) {
                setReport(data);
            }
            setLoading(false);
        }, 500); // Simulate API call delay
    }, [reportId]);

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ height: '80vh' }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    if (!report) {
        return (
            <div className="container py-5 text-center">
                <h1 className="text-danger">Report Not Found</h1>
                <p className="lead">The report with ID "{reportId}" could not be found.</p>
                <button onClick={() => navigate(-1)} className="btn btn-primary mt-3">
                    Go Back
                </button>
            </div>
        );
    }

    const currentStatus = report.statusHistory[report.statusHistory.length - 1].status;
    const currentNote = report.statusHistory[report.statusHistory.length - 1].note;

    return (
        <div className="container py-5">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="card shadow-lg p-4"
            >
                <button onClick={() => navigate(-1)} className="btn btn-outline-secondary mb-3 align-self-start">
                    <ArrowLeft className="me-2" /> Back to Dashboard
                </button>

                <h1 className="fw-bold mb-2">{report.title}</h1>
                <p className="lead text-muted">{reportId} - Status: <span className={`fw-bold ${getStatusColor(currentStatus)}`}>{currentStatus}</span></p>

                <hr />

                <div className="row g-4 mb-4">
                    <div className="col-md-6">
                        <img src={report.photo} alt={report.title} className="img-fluid rounded" />
                    </div>
                    <div className="col-md-6">
                        <h4 className="fw-bold">Details</h4>
                        <ul className="list-unstyled">
                            <li className="d-flex align-items-center mb-2">
                                <MapPin className="me-2 text-primary" /> <strong>Location:</strong> {report.location}
                            </li>
                            <li className="d-flex align-items-center mb-2">
                                <Calendar className="me-2 text-primary" /> <strong>Submitted On:</strong> {report.date}
                            </li>
                            <li className="d-flex align-items-center mb-2">
                                <UploadCloud className="me-2 text-primary" /> <strong>Description:</strong> {report.description}
                            </li>
                        </ul>
                    </div>
                </div>

                <h4 className="fw-bold mb-3">Timeline of Progress</h4>
                <div className="timeline">
                    {report.statusHistory.map((step, index) => (
                        <div key={index} className={`timeline-item mb-3 d-flex align-items-start ${index === report.statusHistory.length - 1 ? 'active' : ''}`}>
                            <div className={`timeline-icon me-3 d-flex align-items-center justify-content-center rounded-circle ${getStatusColor(step.status)}`}>
                                {getStatusIcon(step.status)}
                            </div>
                            <div className="timeline-content">
                                <h5 className="mb-1">{step.status}</h5>
                                <p className="text-muted mb-0">{step.note}</p>
                                <small className="text-secondary">{new Date(step.timestamp).toLocaleString()}</small>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}