// src/pages/HomePage.js

import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, MapPin, CheckCircle, BrainCircuit, Users, BarChart, ArrowRight, ShieldCheck, PlayCircle } from 'lucide-react';
import { Link } from 'react-router-dom'; // Import Link for navigation
import FeatureCard from '../components/FeatureCard'; // Import the reusable FeatureCard component

const Step = ({ number, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -30 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5, delay }}
    viewport={{ once: true }}
    className="d-flex align-items-start gap-3"
  >
    <div className="flex-shrink-0 w-12 h-12 d-flex align-items-center justify-content-center bg-light text-primary font-weight-bold rounded-circle" style={{ width: '48px', height: '48px', fontSize: '1.25rem' }}>
      {number}
    </div>
    <div>
      <h5>{title}</h5>
      <p className="text-muted">{description}</p>
    </div>
  </motion.div>
);

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient pt-5 pb-5 text-center text-dark" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="display-4 fw-bold">Empowering Communities.<br /><span className="text-primary">Building Smarter Cities.</span></h1>
            <p className="lead mt-3">CivicSense is the intelligent platform that connects citizens directly with their local government to solve civic issues faster and more efficiently.</p>
            <div className="mt-4 d-flex justify-content-center gap-3">
              {/* Use Link to navigate to the report form page */}
              <Link to="/report" className="btn btn-primary btn-lg">
                Report an issue <ArrowRight className="ms-2" />
              </Link>
              <button className="btn btn-outline-secondary btn-lg">Request a Demo</button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">A Simple Path to a Better City</h2>
            <p className="text-muted">Three easy steps for any citizen to make a real impact.</p>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <FeatureCard
                icon={Smartphone}
                title="1. Report an Issue"
                description="Snap a photo or record a voice note. Our app automatically tags the location. It takes less than 30 seconds."
                delay={0.1}
              />
            </div>
            <div className="col-md-4">
              <FeatureCard
                icon={MapPin}
                title="2. Track Progress"
                description="Receive real-time notifications as your report is acknowledged, assigned, and resolved by the right department."
                delay={0.2}
              />
            </div>
            <div className="col-md-4">
              <FeatureCard
                icon={CheckCircle}
                title="3. Customer Feedback"
                description="Get confirmation when the issue is fixed. Your feedback helps improve your community and holds officials accountable."
                delay={0.3}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Demo Video Section */}
      <section className="py-5 bg-light text-center">
        <div className="container">
          <h2 className="fw-bold mb-3">See CivicSense in Action</h2>
          <p className="text-muted mb-4">Watch our short demo to see how easy it is to improve your community.</p>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} viewport={{ once: true }}>
            <div className="position-relative mx-auto" style={{ maxWidth: '600px' }}>
              <img src="https://via.placeholder.com/600x400?text=Demo+Thumbnail" alt="Demo Thumbnail" className="img-fluid rounded shadow-sm opacity-75" />
              <div className="position-absolute top-50 start-50 translate-middle">
                <PlayCircle size={80} className="text-white" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* The Solution for Municipalities */}
      <section id="solution" className="py-5 bg-white">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-md-6">
              <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }}>
                <h2 className="fw-bold">The Future of Civic Management</h2>
                <p className="text-muted">CivicSense provides a powerful, AI-driven dashboard for municipal staff to manage, prioritize, and analyze civic issues with unprecedented efficiency.</p>
                <ul className="list-unstyled mt-4">
                  <li className="d-flex align-items-start mb-3">
                    <ShieldCheck className="text-success me-2" />
                    <div><strong>Automated Routing:</strong> AI directs reports to the correct department, from sanitation to public works, saving valuable time.</div>
                  </li>
                  <li className="d-flex align-items-start mb-3">
                    <ShieldCheck className="text-success me-2" />
                    <div><strong>Predictive Insights:</strong> Identify hotspots and predict future issues based on historical data and seasonal trends.</div>
                  </li>
                  <li className="d-flex align-items-start">
                    <ShieldCheck className="text-success me-2" />
                    <div><strong>Resource Optimization:</strong> Allocate staff and resources effectively based on real-time needs and workload balancing.</div>
                  </li>
                </ul>
              </motion.div>
            </div>
            <div className="col-md-6">
              <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }} viewport={{ once: true }}>
                <div className="card shadow-lg border-0">
                  <div className="card-header bg-light border-bottom">
                    <h5 className="mb-0">Admin Dashboard</h5>
                  </div>
                  <div className="card-body">
                    <img src="https://via.placeholder.com/600x400?text=Dashboard+Mockup" alt="Dashboard mockup" className="img-fluid rounded" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Report Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row align-items-start g-4">
            {/* Left Column: Heading & Subheading */}
            <div className="col-md-6">
              <h2 className="fw-bold">Reporting an Issue is Effortless</h2>
              <p className="text-muted mt-3">
                We've designed the reporting process to be as simple and fast as possible.<br />
                Here’s a detailed look at how it works.
              </p>
            </div>

            {/* Right Column: Steps */}
            <div className="col-md-6">
              <Step
                number="1"
                title="Open the App & Tap Report"
                description="One tap on the main screen is all it takes to start a new report. No complicated menus to navigate."
                delay={0.1}
              />
              <Step
                number="2"
                title="Describe the Issue"
                description="Use your voice to dictate or simply type a short description. Our AI helps suggest categories for faster submission."
                delay={0.2}
              />
              <Step
                number="3"
                title="Snap a Photo"
                description="A picture provides crucial context. It's optional, but highly recommended for a faster resolution."
                delay={0.3}
              />
              <Step
                number="4"
                title="Confirm & Submit"
                description="Your location is added automatically. Just give it a final look and hit 'Send'. Your report is now on its way."
                delay={0.4}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Features Section */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Powered by Cutting-Edge Technology</h2>
            <p className="text-muted">Our platform is more than just a reporting tool. It's an intelligent ecosystem for civic progress.</p>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <FeatureCard
                icon={BrainCircuit}
                title="AI Smart Classification"
                description="Our computer vision AI analyzes images to automatically categorize issues and assess their severity, ensuring high-priority problems are addressed first."
                delay={0.1}
              />
            </div>
            <div className="col-md-4">
              <FeatureCard
                icon={Users}
                title="Community Validation"
                description="Empower citizens to upvote and validate reports, creating a crowdsourced layer of data that helps municipalities prioritize effectively."
                delay={0.2}
              />
            </div>
            <div className="col-md-4">
              <FeatureCard
                icon={BarChart}
                title="Predictive Maintenance"
                description="Leverage data to move from reactive fixes to proactive maintenance, anticipating needs and optimizing resource allocation for the long term."
                delay={0.3}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-5 bg-primary text-white text-center">
        <div className="container">
          <h2 className="fw-bold">Ready to Transform Your City?</h2>
          <p className="mt-3 mb-4 text-light">Join the growing network of smart cities and engaged communities using CivicSense to build a better future, one report at a time.</p>
          <button className="btn btn-light btn-lg text-primary">Get Started Today</button>
        </div>
      </section>
    </div>
  );
}