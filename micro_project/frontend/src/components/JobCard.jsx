import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Briefcase, DollarSign, Clock } from 'lucide-react';
import './JobCard.css';

const JobCard = ({ job }) => {
    return (
        <div className="job-card glass-card d-flex flex-column justify-between animate-fade-in">
            <div>
                <div className="d-flex justify-between align-center mb-1">
                    <h3 className="job-title text-primary">{job.title}</h3>
                    <span className="job-type-badge">{job.type}</span>
                </div>
                <p className="job-company font-bold mb-1">{job.company}</p>
                
                <div className="job-details d-flex flex-column gap-1 mb-2 text-secondary">
                    <div className="d-flex align-center gap-1">
                        <MapPin size={16} />
                        <span>{job.location}</span>
                    </div>
                    <div className="d-flex align-center gap-1">
                        <Briefcase size={16} />
                        <span>{job.experienceLevel}</span>
                    </div>
                    <div className="d-flex align-center gap-1">
                        <DollarSign size={16} />
                        <span>{job.salary}</span>
                    </div>
                    <div className="d-flex align-center gap-1">
                        <Clock size={16} />
                        <span>Posted {new Date(job.createdAt).toLocaleDateString()}</span>
                    </div>
                </div>
            </div>
            
            <Link to={`/jobs/${job._id}`} className="btn btn-outline" style={{ width: '100%' }}>
                View Details
            </Link>
        </div>
    );
};

export default JobCard;
