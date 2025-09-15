// src/pages/FeaturePage.js

import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, MapPin, CheckCircle, BrainCircuit, Users, BarChart, ShieldCheck } from 'lucide-react';
import FeatureCard from '../components/FeatureCard'; // Re-use the card component

const FeatureSection = ({ title, description, features, reverse = false }) => {
    return (
        <section className="py-5 bg-white">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className={`row g-4 align-items-center ${reverse ? 'flex-row-reverse' : ''}`}
                >
                    <div className="col-md-6">
                        <h2 className="fw-bold">{title}</h2>
                        <p className="text-muted">{description}</p>
                        <div className="mt-4">
                            {features.map((feature, index) => (
                                <div key={index} className="d-flex align-items-start mb-3">
                                    <ShieldCheck className="text-success me-2" />
                                    <div>
                                        <strong>{feature.title}:</strong> {feature.text}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="col-md-6 text-center">
                        <img src="https://via.placeholder.com/600x400?text=Mockup" alt="Mockup" className="img-fluid rounded shadow-sm" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default function FeaturePage() {
    return (
        <div>
            {/* Hero Section for Features */}
            <section className="bg-primary text-white py-5 text-center">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="display-4 fw-bold">Our Powerful Features</h1>
                        <p className="lead mt-3">CivicSense is built with a suite of tools designed for both citizens and municipalities to foster a stronger community.</p>
                    </motion.div>
                </div>
            </section>

            {/* Features for Citizens */}
            <section className="py-5 bg-light">
                <div className="container">
                    <div className="text-center mb-5">
                        <h2 className="fw-bold">For Citizens</h2>
                        <p className="text-muted">Simple, intuitive tools to report issues and stay informed.</p>
                    </div>
                    <div className="row g-4">
                        <div className="col-md-4">
                            <FeatureCard
                                icon={Smartphone}
                                title="Mobile Reporting"
                                description="Report issues directly from your smartphone with photos, videos, and voice notes."
                                delay={0.1}
                            />
                        </div>
                        <div className="col-md-4">
                            <FeatureCard
                                icon={MapPin}
                                title="Geo-Tagging"
                                description="Automatically pinpoint the location of the issue for precise reporting."
                                delay={0.2}
                            />
                        </div>
                        <div className="col-md-4">
                            <FeatureCard
                                icon={CheckCircle}
                                title="Status Tracking"
                                description="Receive real-time updates and notifications on the status of your reported issues."
                                delay={0.3}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Features for Municipalities */}
            <section className="py-5 bg-white">
                <div className="container">
                    <div className="text-center mb-5">
                        <h2 className="fw-bold">For Municipalities</h2>
                        <p className="text-muted">An intelligent dashboard to streamline management and analysis.</p>
                    </div>
                    <div className="row g-4">
                        <div className="col-md-4">
                            <FeatureCard
                                icon={BrainCircuit}
                                title="AI-Powered Routing"
                                description="Our AI automatically classifies reports and assigns them to the correct department, saving time and resources."
                                delay={0.1}
                            />
                        </div>
                        <div className="col-md-4">
                            <FeatureCard
                                icon={Users}
                                title="Community Validation"
                                description="Allow citizens to upvote and add comments to reports, helping you prioritize based on community needs."
                                delay={0.2}
                            />
                        </div>
                        <div className="col-md-4">
                            <FeatureCard
                                icon={BarChart}
                                title="Actionable Analytics"
                                description="Gain valuable insights with an intuitive dashboard that provides data on trends, resolution times, and team performance."
                                delay={0.3}
                            />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}