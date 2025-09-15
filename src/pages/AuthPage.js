// src/pages/AuthPage.js

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Lock, LogIn, UserPlus } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const GoogleIcon = () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M17.64 9.2045c0-.6388-.0575-1.2514-.1538-1.8514H9V10.18h4.755c-.2045 1.1578-.8637 2.148-1.8612 2.8228v2.2475h2.8943c1.693-1.5583 2.673-3.8427 2.673-6.5508z" fill="#4285F4"/>
        <path d="M9 18c2.43 0 4.47-0.806 5.96-2.1818l-2.8943-2.2475c-.802 0.54-1.8236 0.8643-3.0657 0.8643-2.3582 0-4.354-1.5912-5.068-3.7383H.9575v2.3275C2.4552 16.148 5.5683 18 9 18z" fill="#34A853"/>
        <path d="M3.932 10.9575c-.1795-0.54-.2778-1.116-.2778-1.711s.0983-1.171.2778-1.711V5.2082H.9575C.3588 6.4533 0 7.8285 0 9.2465s.3588 2.7932.9575 4.0383L3.932 10.9575z" fill="#FBBC05"/>
        <path d="M9 3.5857c1.298 0 2.4638 0.4485 3.3887 1.321L15.34 3.01C13.7915 1.5543 11.698 0.627 9 0.627C5.5683 0.627 2.4552 2.4792 0.9575 5.2082l2.9745 2.3275C4.646 5.1768 6.6418 3.5857 9 3.5857z" fill="#EA4335"/>
    </svg>
);

export default function AuthPage({ onLogin }) {
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleGoogleLogin = () => {
        console.log("Attempting to log in with Google...");
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const email = formData.email.toLowerCase();
        let userRole = null;
        let userDepartment = null;

        if (email.endsWith('@admin.com')) {
            userRole = 'admin';
            if (email.startsWith('electrical')) {
                userDepartment = 'electrical';
            } else if (email.startsWith('sanitation')) {
                userDepartment = 'sanitation';
            } else {
                userDepartment = 'general';
            }
        } else {
            userRole = 'user';
        }

        onLogin(userRole, userDepartment);
        navigate('/dashboard');
        console.log(`Successfully logged in as a ${userRole}.`);
    };

    const pageTitle = isLogin ? "Welcome Back!" : "Join CivicSense";
    const subTitle = isLogin ? "Log in to track your reports and engage with the community." : "Create an account to start making a difference today.";
    const buttonText = isLogin ? "Log In" : "Sign Up";
    const toggleText = isLogin ? "New to CivicSense?" : "Already have an account?";
    const toggleActionText = isLogin ? "Sign Up" : "Log In";
    const buttonIcon = isLogin ? <LogIn className="me-2" /> : <UserPlus className="me-2" />;

    return (
        <div className="container py-5">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="card shadow-lg p-4 mx-auto"
                style={{ maxWidth: '450px' }}
            >
                <div className="card-body">
                    <h2 className="text-center fw-bold mb-2">{pageTitle}</h2>
                    <p className="text-center text-muted mb-4">{subTitle}</p>
                    
                    <div className="d-grid gap-2 mb-3">
                        <button
                            type="button"
                            className="btn btn-outline-dark btn-lg d-flex align-items-center justify-content-center"
                            onClick={handleGoogleLogin}
                        >
                            <GoogleIcon /> Log In with Google
                        </button>
                    </div>

                    <div className="text-center my-3">
                        <small className="text-muted">or</small>
                    </div>

                    <form onSubmit={handleSubmit}>
                        {!isLogin && (
                            <div className="mb-3">
                                <label htmlFor="name" className="form-label">Name</label>
                                <div className="input-group">
                                    <span className="input-group-text"><User size={20} /></span>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required={!isLogin}
                                    />
                                </div>
                            </div>
                        )}
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">Email address</label>
                            <div className="input-group">
                                <span className="input-group-text"><Mail size={20} /></span>
                                <input
                                    type="email"
                                    className="form-control"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                        </div>
                        <div className="mb-4">
                            <label htmlFor="password" className="form-label">Password</label>
                            <div className="input-group">
                                <span className="input-group-text"><Lock size={20} /></span>
                                <input
                                    type="password"
                                    className="form-control"
                                    id="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                        </div>
                        <div className="d-grid gap-2">
                            <button type="submit" className="btn btn-primary btn-lg">
                                {buttonIcon} {buttonText}
                            </button>
                        </div>
                    </form>
                    
                    <hr className="my-4" />
                    <p className="text-center text-muted">
                        {toggleText}
                        <button 
                            type="button" 
                            className="btn btn-link p-0 ms-2"
                            onClick={() => setIsLogin(!isLogin)}
                        >
                            {toggleActionText}
                        </button>
                    </p>
                </div>
            </motion.div>
        </div>
    );
}