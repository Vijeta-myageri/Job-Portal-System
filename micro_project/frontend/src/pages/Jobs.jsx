import React, { useState, useEffect } from 'react';
import { Search, Filter } from 'lucide-react';
import JobCard from '../components/JobCard';
import api from '../utils/api';

const Jobs = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        keyword: '',
        location: '',
        type: ''
    });

    const fetchJobs = async () => {
        setLoading(true);
        try {
            const queryParams = new URLSearchParams(filters).toString();
            const response = await api.get(`/jobs?${queryParams}`);
            setJobs(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching jobs', error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobs();
        // eslint-disable-next-line
    }, []);

    const handleChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchJobs();
    };

    return (
        <div className="page-container container">
            <div className="d-flex justify-between align-center mb-2">
                <h1 className="text-primary">Search Jobs</h1>
            </div>

            <div className="glass-card mb-3 animate-fade-in">
                <form onSubmit={handleSearch} className="d-flex gap-2 flex-wrap">
                    <div className="flex-1" style={{ minWidth: '200px' }}>
                        <div className="d-flex align-center" style={{ border: '1px solid #ced4da', borderRadius: 'var(--radius-md)', padding: '0 10px', background: 'var(--white)' }}>
                            <Search size={18} className="text-secondary" />
                            <input 
                                type="text" 
                                name="keyword" 
                                placeholder="Job title, keywords, or company" 
                                className="form-control" 
                                style={{ border: 'none', background: 'transparent', boxShadow: 'none' }}
                                value={filters.keyword}
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                    
                    <div className="flex-1" style={{ minWidth: '200px' }}>
                        <input 
                            type="text" 
                            name="location" 
                            placeholder="Location (e.g. Remote, New York)" 
                            className="form-control"
                            value={filters.location}
                            onChange={handleChange}
                        />
                    </div>
                    
                    <div className="flex-1" style={{ minWidth: '150px' }}>
                        <select name="type" className="form-control" value={filters.type} onChange={handleChange}>
                            <option value="">All Job Types</option>
                            <option value="Full-time">Full-time</option>
                            <option value="Part-time">Part-time</option>
                            <option value="Contract">Contract</option>
                            <option value="Internship">Internship</option>
                        </select>
                    </div>
                    
                    <button type="submit" className="btn btn-primary d-flex align-center gap-1">
                        <Filter size={18} /> Filter
                    </button>
                </form>
            </div>

            {loading ? (
                <div className="text-center py-3">Loading jobs...</div>
            ) : jobs.length === 0 ? (
                <div className="text-center py-3 glass-card">
                    <h3 className="text-secondary">No jobs found matching your criteria.</h3>
                </div>
            ) : (
                <div className="jobs-grid">
                    {jobs.map(job => (
                        <JobCard key={job._id} job={job} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Jobs;
