// src/pages/AdminDashboard.js

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Filter, Trash2 } from 'lucide-react';

const allReports = [
    { id: 'RPT-001', title: 'Broken Streetlight', category: 'electrical', status: 'Pending Review', description: 'Streetlight is flickering and needs replacement.' },
    { id: 'RPT-002', title: 'Overflowing Public Dustbin', category: 'sanitation', status: 'In Progress', description: 'Garbage bin near park is full and overflowing onto the sidewalk.' },
    { id: 'RPT-003', title: 'Graffiti on Bridge Wall', category: 'sanitation', status: 'Pending Review', description: 'Large graffiti on the side of the bridge near the river.' },
    { id: 'RPT-004', title: 'Fallen Power Line', category: 'electrical', status: 'Pending Review', description: 'Power line has fallen across the road. Urgent action required.' },
    { id: 'RPT-005', title: 'Pothole on Road', category: 'road', status: 'In Progress', description: 'Large pothole causing traffic issues.' },
    { id: 'RPT-006', title: 'Broken Signage', category: 'electrical', status: 'Resolved', description: 'Street sign is broken and needs repair.' },
];

export default function AdminDashboard({ userDepartment }) {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        setTimeout(() => {
            if (userDepartment) {
                const filteredReports = allReports.filter(report => report.category === userDepartment);
                setReports(filteredReports);
            } else {
                setReports(allReports);
            }
            setLoading(false);
        }, 500);
    }, [userDepartment]);

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ height: '80vh' }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="container py-5"
        >
            <h1 className="fw-bold text-center mb-2">Admin Dashboard</h1>
            <p className="lead text-center text-muted">
                {userDepartment ? `Viewing reports for the ${userDepartment} department.` : `Viewing all reports.`}
            </p>
            <hr className="my-4" />

            <div className="card my-4 p-4 shadow-sm">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h3 className="mb-0">
                        <Filter className="me-2" />
                        {userDepartment ? `My Department's Reports` : `All Reports`}
                    </h3>
                </div>
                {reports.length > 0 ? (
                    <table className="table table-striped table-hover">
                        <thead>
                            <tr>
                                <th>Report ID</th>
                                <th>Issue</th>
                                <th>Category</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reports.map(report => (
                                <tr key={report.id}>
                                    <td>{report.id}</td>
                                    <td>{report.title}</td>
                                    <td><span className="badge bg-secondary">{report.category}</span></td>
                                    <td>
                                        <span className={`badge bg-${report.status === 'Resolved' ? 'success' : report.status === 'In Progress' ? 'warning' : 'danger'}`}>
                                            {report.status}
                                        </span>
                                    </td>
                                    <td>
                                        <button className="btn btn-sm btn-outline-primary me-2">View</button>
                                        <button className="btn btn-sm btn-danger"><Trash2 size={16} /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <div className="text-center p-5">
                        <p className="lead text-muted">No reports found for this department.</p>
                    </div>
                )}
            </div>
        </motion.div>
    );
}