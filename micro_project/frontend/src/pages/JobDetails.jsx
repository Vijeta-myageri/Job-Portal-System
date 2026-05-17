import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MapPin, Briefcase, DollarSign, Clock, ArrowLeft, Building, CheckCircle } from 'lucide-react';
import api from '../utils/api';
import './JobDetails.css'; // Optional, but can use inline or global classes

const JobDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchJobDetails = async () => {
            try {
                const response = await api.get(`/jobs/${id}`);
                setJob(response.data);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching job details', err);
                setError('Failed to load job details. Please try again.');
                setLoading(false);
            }
        };

        fetchJobDetails();
    }, [id]);

    if (loading) return <div className="page-container container text-center py-4">Loading job details...</div>;
    if (error) return <div className="page-container container text-center py-4 text-error">{error}</div>;
    if (!job) return <div className="page-container container text-center py-4">Job not found.</div>;

    return (
        <div className="page-container container animate-fade-in">
            <Link to="/jobs" className="btn btn-outline d-inline-flex align-center gap-1 mb-3">
                <ArrowLeft size={16} /> Back to Jobs
            </Link>

            <div className="job-details-grid">
                {/* Main Content */}
                <div className="job-main-content glass-card p-4">
                    <div className="d-flex justify-between align-start mb-2">
                        <div>
                            <h1 className="text-primary mb-1">{job.title}</h1>
                            <div className="d-flex align-center gap-2 text-secondary mb-3">
                                <div className="d-flex align-center gap-1">
                                    <Building size={18} />
                                    <span className="font-bold">{job.company}</span>
                                </div>
                                <div className="d-flex align-center gap-1">
                                    <MapPin size={18} />
                                    <span>{job.location}</span>
                                </div>
                            </div>
                        </div>
                        <span className="job-type-badge large">{job.type}</span>
                    </div>

                    <div className="job-meta-cards d-flex gap-3 mb-4 flex-wrap">
                        <div className="meta-card glass-card flex-1 p-2 d-flex align-center gap-2">
                            <DollarSign className="text-primary" size={24} />
                            <div>
                                <p className="text-secondary small m-0">Salary</p>
                                <p className="font-bold m-0">{job.salary}</p>
                            </div>
                        </div>
                        <div className="meta-card glass-card flex-1 p-2 d-flex align-center gap-2">
                            <Briefcase className="text-primary" size={24} />
                            <div>
                                <p className="text-secondary small m-0">Experience</p>
                                <p className="font-bold m-0">{job.experienceLevel}</p>
                            </div>
                        </div>
                        <div className="meta-card glass-card flex-1 p-2 d-flex align-center gap-2">
                            <Clock className="text-primary" size={24} />
                            <div>
                                <p className="text-secondary small m-0">Posted</p>
                                <p className="font-bold m-0">{new Date(job.createdAt).toLocaleDateString()}</p>
                            </div>
                        </div>
                    </div>

                    <div className="job-section mb-4">
                        <h2 className="section-title mb-2">Job Description</h2>
                        <div className="job-description text-secondary" style={{ whiteSpace: 'pre-line', lineHeight: '1.6' }}>
                            {job.description}
                        </div>
                    </div>

                    {job.requirements && job.requirements.length > 0 && (
                        <div className="job-section mb-4">
                            <h2 className="section-title mb-2">Requirements & Skills</h2>
                            <ul className="requirements-list">
                                {job.requirements.map((req, index) => (
                                    <li key={index} className="d-flex align-start gap-2 mb-1 text-secondary">
                                        <CheckCircle size={18} className="text-primary" style={{ marginTop: '3px', flexShrink: 0 }} />
                                        <span>{req}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>

                {/* Sidebar */}
                <div className="job-sidebar">
                    <div className="glass-card p-3 mb-3 sticky" style={{ top: '20px' }}>
                        <h3 className="mb-2">Ready to Apply?</h3>
                        <p className="text-secondary mb-3 small">Join {job.company} and make an impact. Apply now to start your journey.</p>
                        <Link to={`/jobs/${job._id}/apply`} className="btn btn-primary w-100 mb-2 text-center d-block" style={{ textDecoration: 'none', boxSizing: 'border-box' }}>
                            Apply Now
                        </Link>
                        <p className="text-center text-secondary small m-0">
                            By applying, you agree to our terms and conditions.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobDetails;
