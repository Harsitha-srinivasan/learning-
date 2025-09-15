// src/pages/Layout.js

import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
export default function Layout({ children }) {
    return (
        <div className="min-vh-100 d-flex flex-column bg-white text-dark">
            <header className="sticky-top bg-white border-bottom shadow-sm">
                <div className="container d-flex justify-content-between align-items-center py-3">
                    <Link to="/" className="d-flex align-items-center text-decoration-none">
                        <ShieldCheck className="text-primary me-2" size={32} />
                        <span className="h4 mb-0 text-dark">CivicSense</span>
                    </Link>
                    <nav className="d-none d-md-flex gap-4">
                        {/* Use Link for internal navigation */}
                        <Link to="/features" className="text-dark text-decoration-none">Features</Link>
                        <Link to="/solution" className="text-dark text-decoration-none">Our Solution</Link>
                        <Link to="/contact" className="text-dark text-decoration-none">Contact</Link>
                    </nav>
                    <div className="d-flex gap-2">
                        <Link to="/auth" className="btn btn-outline-secondary d-none d-md-block">Log In</Link>
                        <Link to="/auth" className="btn btn-primary">Request a Demo</Link>
                    </div>
                </div>
            </header>
            <main className="flex-grow-1">
                {children}
            </main>
            {/* Add a footer if needed */}
        </div>
    );
}