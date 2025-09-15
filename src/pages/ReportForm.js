// src/pages/ReportForm.js

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Mic, MapPin, Edit, UploadCloud, Send, PlayCircle } from 'lucide-react';
import { submitReport } from '../api/reportService'; // Assuming you have an API service to handle the submission.

export default function ReportForm() {
    const [formData, setFormData] = useState({
        photos: [],
        video: null,
        description: '',
        voiceRecording: null,
        location: { lat: null, lng: null },
        manualAddress: '',
        landmark: '',
        issueType: '',
        name: '',
        email: ''
    });

    const [status, setStatus] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    // Get user's current location using browser's geolocation API
    const getGeolocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setFormData(prevData => ({
                        ...prevData,
                        location: {
                            lat: position.coords.latitude,
                            lng: position.coords.longitude
                        }
                    }));
                },
                (error) => {
                    console.error("Geolocation Error:", error);
                    alert("Could not detect your location. Please enter it manually.");
                }
            );
        } else {
            alert("Geolocation is not supported by your browser.");
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleFileChange = (e) => {
        const { name, files } = e.target;
        if (name === 'photos') {
            setFormData(prevData => ({
                ...prevData,
                photos: [...prevData.photos, ...files]
            }));
        } else {
            setFormData(prevData => ({
                ...prevData,
                [name]: files[0]
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setStatus(null);

        // Prepare form data for API submission
        const data = new FormData();
        formData.photos.forEach((photo, index) => {
            data.append(`photo_${index}`, photo);
        });
        if (formData.video) {
            data.append('video', formData.video);
        }
        if (formData.voiceRecording) {
            data.append('voiceRecording', formData.voiceRecording);
        }
        data.append('description', formData.description);
        data.append('location', JSON.stringify(formData.location));
        data.append('manualAddress', formData.manualAddress);
        data.append('landmark', formData.landmark);
        data.append('issueType', formData.issueType);
        data.append('name', formData.name);
        data.append('Contact no', formData.contacno);

        try {
            // Call the submitReport function from reportService
            const response = await submitReport(data);
            console.log("Report submitted successfully:", response);
            setStatus({ type: 'success', message: 'Your report has been submitted successfully!' });
            // Reset form
            setFormData({
                photos: [], video: null, description: '', voiceRecording: null,
                location: { lat: null, lng: null }, manualAddress: '', landmark: '',
                issueType: '', name: '', contactno: ''
            });
        } catch (error) {
            console.error("Failed to submit report:", error);
            setStatus({ type: 'error', message: 'Failed to submit report. Please try again.' });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="container py-5">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="card shadow-lg p-4"
            >
                <h2 className="text-center fw-bold mb-4">Report an Issue</h2>
                <p className="text-center text-muted mb-5">Your voice matters. Help us build a better community by reporting a civic issue.</p>

                {status && (
                    <div className={`alert alert-${status.type === 'success' ? 'success' : 'danger'}`} role="alert">
                        {status.message}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    {/* Media Upload Section */}
                    <div className="mb-4 border p-3 rounded">
                        <h5 className="mb-3"><UploadCloud className="me-2" /> Media Upload (Photos/Videos)</h5>
                        <div className="row g-3">
                            <div className="col-md-6">
                                <label htmlFor="photos" className="form-label d-flex align-items-center"><Camera className="me-2" />Photos (up to 5)</label>
                                <input type="file" className="form-control" id="photos" name="photos" accept="image/*" multiple onChange={handleFileChange} />
                            </div>
                            <div className="col-md-6">
                                <label htmlFor="video" className="form-label d-flex align-items-center"><PlayCircle className="me-2" />Video (optional)</label>
                                <input type="file" className="form-control" id="video" name="video" accept="video/*" onChange={handleFileChange} />
                            </div>
                        </div>
                    </div>

                    {/* Description Section */}
                    <div className="mb-4 border p-3 rounded">
                        <h5 className="mb-3"><Edit className="me-2" /> Issue Description</h5>
                        <div className="mb-3">
                            <label htmlFor="description" className="form-label">Description (Text)</label>
                            <textarea className="form-control" id="description" name="description" rows="3" value={formData.description} onChange={handleInputChange} required></textarea>
                        </div>
                        <div className="mb-3">
                            <label htmlFor="voiceRecording" className="form-label d-flex align-items-center"><Mic className="me-2" />Voice Description (optional)</label>
                            <input type="file" className="form-control" id="voiceRecording" name="voiceRecording" accept="audio/*" onChange={handleFileChange} />
                        </div>
                    </div>

                    {/* Location Section */}
                    <div className="mb-4 border p-3 rounded">
                        <h5 className="mb-3"><MapPin className="me-2" /> Location Details</h5>
                        <div className="d-grid mb-3">
                            <button type="button" className="btn btn-outline-primary" onClick={getGeolocation}>
                                Use My Current Location (Auto-detect)
                            </button>
                        </div>
                        {formData.location.lat && (
                            <div className="alert alert-info mt-2">
                                Location Detected: Lat: {formData.location.lat.toFixed(4)}, Lng: {formData.location.lng.toFixed(4)}
                            </div>
                        )}
                        <div className="row g-3">
                            <div className="col-md-6">
                                <label htmlFor="manualAddress" className="form-label">Manual Address</label>
                                <input type="text" className="form-control" id="manualAddress" name="manualAddress" value={formData.manualAddress} onChange={handleInputChange} />
                            </div>
                            <div className="col-md-6">
                                <label htmlFor="landmark" className="form-label">Nearby Landmark</label>
                                <input type="text" className="form-control" id="landmark" name="landmark" value={formData.landmark} onChange={handleInputChange} />
                            </div>
                        </div>
                    </div>

                    {/* Classification & Personal Info */}
                    <div className="mb-4 border p-3 rounded">
                        <h5 className="mb-3">Report Details & Your Info</h5>
                        <div className="mb-3">
                            <label htmlFor="issueType" className="form-label">Issue Type</label>
                            <select className="form-select" id="issueType" name="issueType" value={formData.issueType} onChange={handleInputChange} required>
                                <option value="">Select an issue category</option>
                                <option value="Pothole">Pothole</option>
                                <option value="Broken Streetlight">Broken Streetlight</option>
                                <option value="Overflowing Trash">Overflowing Trash Bin</option>
                                <option value="Water Leak">Water Leak</option>
                                <option value="Illegal Dumping">Illegal Dumping</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div className="row g-3">
                            <div className="col-md-6">
                                <label htmlFor="name" className="form-label">Your Name</label>
                                <input type="text" className="form-control" id="name" name="name" value={formData.name} onChange={handleInputChange} required />
                            </div>
                            <div className="col-md-6">
                                <label htmlFor="contact no" className="form-label">Your contact</label>
                                <input type="contact no" className="form-control" id="contact no" name="contact no" value={formData.email} onChange={handleInputChange} required />
                            </div>
                        </div>
                    </div>

                    <div className="d-grid mt-4">
                        <button type="submit" className="btn btn-primary btn-lg" disabled={isLoading}>
                            {isLoading ? 'Submitting...' : (
                                <>
                                    <Send className="me-2" /> Submit Report
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
}
