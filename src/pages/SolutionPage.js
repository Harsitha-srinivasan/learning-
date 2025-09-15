// src/pages/SolutionPage.js

import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, MapPin, CheckCircle, BrainCircuit, Users, BarChart } from 'lucide-react';

const SolutionCard = ({ title, description, icon: Icon, delay }) => {
    return (
        <motion.div
            className="card h-100 shadow-sm border-0"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay }}
            viewport={{ once: true }}
        >
            <div className="card-body text-center p-4">
                <div className="mb-3">
                    <Icon size={48} className="text-primary" />
                </div>
                <h5 className="card-title fw-bold">{title}</h5>
                <p className="card-text text-muted">{description}</p>
            </div>
        </motion.div>
    );
};

const SolutionPage = () => {
    return (
        <div className="bg-light">
            {/* Hero Section */}
            <section className="bg-primary text-white py-5 py-md-5 text-center">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="display-4 fw-bold">Our Solution for a Smarter City</h1>
                        <p className="lead mt-3">
                            CivicSense bridges the gap between citizens and local government to resolve community issues faster and more efficiently.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* How It Works Section - For Citizens */}
            <section className="py-5">
                <div className="container">
                    <div className="text-center mb-5">
                        <h2 className="fw-bold">For Citizens</h2>
                        <p className="text-muted">A simple, three-step process to make your voice heard.</p>
                    </div>
                    <div className="row g-4">
                        <div className="col-md-4">
                            <SolutionCard
                                title="1. Report an Issue"
                                description="Use your smartphone to quickly report a problem like a pothole or broken streetlight."
                                icon={Smartphone}
                                delay={0.1}
                            />
                        </div>
                        <div className="col-md-4">
                            <SolutionCard
                                title="2. Track Progress"
                                description="Get real-time updates as your report is reviewed, assigned, and resolved."
                                icon={CheckCircle}
                                delay={0.2}
                            />
                        </div>
                        <div className="col-md-4">
                            <SolutionCard
                                title="3. See the Impact"
                                description="Receive a notification when the issue is resolved and see how you helped improve your community."
                                icon={MapPin}
                                delay={0.3}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works Section - For Municipalities */}
            <section className="py-5 bg-white">
                <div className="container">
                    <div className="text-center mb-5">
                        <h2 className="fw-bold">For Municipalities</h2>
                        <p className="text-muted">An intelligent dashboard to streamline management and analysis.</p>
                    </div>
                    <div className="row g-4">
                        <div className="col-md-4">
                            <SolutionCard
                                title="AI-Powered Routing"
                                description="Our system automatically categorizes and routes reports to the correct department, reducing manual effort."
                                icon={BrainCircuit}
                                delay={0.1}
                            />
                        </div>
                        <div className="col-md-4">
                            <SolutionCard
                                title="Engage Citizens"
                                description="Foster a sense of community by allowing citizens to provide feedback and upvote reports, helping you prioritize."
                                icon={Users}
                                delay={0.2}
                            />
                        </div>
                        <div className="col-md-4">
                            <SolutionCard
                                title="Actionable Insights"
                                description="Gain valuable data on community needs and response times with a comprehensive analytics dashboard."
                                icon={BarChart}
                                delay={0.3}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action Section */}
            <section className="py-5 text-center bg-primary text-white">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="fw-bold">Ready to Empower Your Community?</h2>
                        <p className="lead mt-3">
                            Join CivicSense today and start building a smarter, more responsive city.
                        </p>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default SolutionPage;