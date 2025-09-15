// src/App.js

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './pages/Layout';
import Homepage from './pages/Homepage';
import ReportForm from './pages/ReportForm';
import FeaturePage from './pages/FeaturePage';
import AuthPage from './pages/AuthPage';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import TrackProgressPage from './pages/TrackProgressPage';
import './styles/app.css';

function App() {
    // This state will hold the user's role and department after they log in
    const [userRole, setUserRole] = useState(null);
    const [userDepartment, setUserDepartment] = useState(null);

    const handleLogin = (role, department) => {
        setUserRole(role);
        setUserDepartment(department);
    };

    return (
        <Router>
            <Layout userRole={userRole}>
                <Routes>
                    <Route path="/" element={<Homepage />} />
                    <Route path="/report" element={<ReportForm />} />
                    <Route path="/features" element={<FeaturePage />} />
                    
                    <Route path="/auth" element={<AuthPage onLogin={handleLogin} />} />

                    <Route path="/track/:reportId" element={<TrackProgressPage />} />

                    <Route 
                        path="/dashboard" 
                        element={
                            userRole === 'admin' ? 
                            <AdminDashboard userDepartment={userDepartment} /> : 
                            userRole === 'user' ? 
                            <UserDashboard /> : 
                            <Navigate to="/auth" replace />
                        }
                    />
                </Routes>
            </Layout>
        </Router>
    );
}

export default App;