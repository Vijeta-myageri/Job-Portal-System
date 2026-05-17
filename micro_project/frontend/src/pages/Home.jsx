import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, TrendingUp, Users, Building } from 'lucide-react';
import JobCard from '../components/JobCard';
import api from '../utils/api';
import './Home.css';

const Home = () => {
    const [latestJobs, setLatestJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const response = await api.get('/jobs');
                setLatestJobs(response.data.slice(0, 3)); // Get only latest 3
                setLoading(false);
            } catch (error) {
                console.error('Error fetching jobs', error);
                setLoading(false);
            }
        };

        fetchJobs();
    }, []);

    return (
        <div className="home-container">
            {/* Hero Section */}
            <section className="hero-section text-center d-flex flex-column justify-center align-center">
                <div className="container animate-fade-in">
                    <h1 className="hero-title">Find Your Dream Job Today</h1>
                    <p className="hero-subtitle mb-2">Connect with top companies and take the next step in your career journey.</p>
                    
                    <div className="hero-search glass-card d-flex gap-1 align-center">
                        <Search className="text-secondary" />
                        <input type="text" placeholder="Job title, keywords, or company" className="search-input" />
                        <Link to="/jobs" className="btn btn-primary" style={{ padding: '12px 30px' }}>Search</Link>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section">
                <div className="container d-flex justify-center gap-3 flex-wrap">
                    <div className="stat-card glass-card text-center flex-1">
                        <TrendingUp size={40} className="text-primary mb-1 mx-auto" />
                        <h3 className="font-bold" style={{ fontSize: '2rem' }}>10K+</h3>
                        <p className="text-secondary">Active Jobs</p>
                    </div>
                    <div className="stat-card glass-card text-center flex-1">
                        <Building size={40} className="text-primary mb-1 mx-auto" />
                        <h3 className="font-bold" style={{ fontSize: '2rem' }}>5K+</h3>
                        <p className="text-secondary">Companies</p>
                    </div>
                    <div className="stat-card glass-card text-center flex-1">
                        <Users size={40} className="text-primary mb-1 mx-auto" />
                        <h3 className="font-bold" style={{ fontSize: '2rem' }}>50K+</h3>
                        <p className="text-secondary">Candidates</p>
                    </div>
                </div>
            </section>

            {/* Latest Jobs Section */}
            <section className="latest-jobs-section container my-3">
                <div className="d-flex justify-between align-center mb-2">
                    <h2 className="section-title">Latest Job Openings</h2>
                    <Link to="/jobs" className="text-primary font-bold">View All Jobs &rarr;</Link>
                </div>
                
                {loading ? (
                    <div className="text-center py-3">Loading jobs...</div>
                ) : (
                    <div className="jobs-grid">
                        {latestJobs.map(job => (
                            <JobCard key={job._id} job={job} />
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Home;
