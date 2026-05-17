import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import api from '../../utils/api';
import { FileText, Award, Calendar } from 'lucide-react';

const JobSeekerDashboard = () => {
    const { user } = useContext(AuthContext);
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchApplications = async () => {
            try {
                const response = await api.get('/applications/my');
                setApplications(response.data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching applications', error);
                setLoading(false);
            }
        };

        fetchApplications();
    }, []);

    if (loading) return <div className="text-center py-3">Loading dashboard...</div>;

    return (
        <div className="page-container container">
            <h1 className="text-primary mb-2">My Dashboard</h1>
            <p className="text-secondary mb-3">Welcome, {user.name}. Here are your recent job applications.</p>

            <div className="d-flex gap-2 mb-3">
                <div className="glass-card flex-1">
                    <div className="d-flex align-center gap-1 mb-1">
                        <FileText className="text-primary" />
                        <h3 className="m-0">Total Applications</h3>
                    </div>
                    <h2>{applications.length}</h2>
                </div>
                <div className="glass-card flex-1">
                    <div className="d-flex align-center gap-1 mb-1">
                        <Award className="text-success" />
                        <h3 className="m-0">Shortlisted</h3>
                    </div>
                    <h2>{applications.filter(a => a.status === 'Shortlisted').length}</h2>
                </div>
            </div>

            <div className="glass-card animate-fade-in">
                <h3 className="mb-2">Application History</h3>
                {applications.length === 0 ? (
                    <p>You haven't applied to any jobs yet. <a href="/jobs" className="text-primary">Find jobs</a></p>
                ) : (
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '2px solid var(--primary-light)', textAlign: 'left' }}>
                                    <th style={{ padding: '10px' }}>Job Role</th>
                                    <th style={{ padding: '10px' }}>Company</th>
                                    <th style={{ padding: '10px' }}>Applied On</th>
                                    <th style={{ padding: '10px' }}>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {applications.map(app => (
                                    <tr key={app._id} style={{ borderBottom: '1px solid #eee' }}>
                                        <td style={{ padding: '10px', fontWeight: '500' }}>{app.job?.title}</td>
                                        <td style={{ padding: '10px' }}>{app.job?.company}</td>
                                        <td style={{ padding: '10px' }}>
                                            <div className="d-flex align-center gap-1">
                                                <Calendar size={14} className="text-secondary" />
                                                {new Date(app.createdAt).toLocaleDateString()}
                                            </div>
                                        </td>
                                        <td style={{ padding: '10px' }}>
                                            <span style={{ 
                                                padding: '4px 8px', 
                                                borderRadius: '4px',
                                                fontSize: '0.85rem',
                                                backgroundColor: app.status === 'Pending' ? '#fff3cd' : 
                                                                 app.status === 'Shortlisted' ? '#d4edda' :
                                                                 app.status === 'Rejected' ? '#f8d7da' : '#cce5ff',
                                                color: app.status === 'Pending' ? '#856404' : 
                                                       app.status === 'Shortlisted' ? '#155724' :
                                                       app.status === 'Rejected' ? '#721c24' : '#004085'
                                            }}>
                                                {app.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default JobSeekerDashboard;
