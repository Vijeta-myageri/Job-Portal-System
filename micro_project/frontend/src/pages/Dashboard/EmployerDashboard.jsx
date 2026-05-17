import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import api from '../../utils/api';
import { PlusCircle, Edit, Trash2, Eye } from 'lucide-react';

const EmployerDashboard = () => {
    const { user } = useContext(AuthContext);
    const [jobs, setJobs] = useState([]);
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('jobs'); // 'jobs' or 'applications'
    
    // CRUD state
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        location: '',
        type: 'Full-time',
        salary: '',
        experienceLevel: '',
        description: '',
        requirements: ''
    });

    useEffect(() => {
        fetchEmployerData();
    }, []);

    const fetchEmployerData = async () => {
        try {
            // Get jobs posted by employer (we can filter from all jobs since employer is user._id)
            const jobsRes = await api.get(`/jobs?keyword=${user.companyName}`);
            // Note: A better approach in a real app is a specific /api/jobs/my route for employers. 
            // Here we'll just filter on frontend for simplicity in this micro-project.
            const myJobs = jobsRes.data.filter(j => j.employer._id === user._id);
            setJobs(myJobs);

            const appRes = await api.get('/applications/employer');
            setApplications(appRes.data);
            
            setLoading(false);
        } catch (error) {
            console.error('Error fetching data', error);
            setLoading(false);
        }
    };

    const updateStatus = async (appId, newStatus) => {
        try {
            await api.put(`/applications/${appId}/status`, { status: newStatus });
            fetchEmployerData(); // Refresh
        } catch (error) {
            console.error('Error updating status', error);
        }
    };

    const handleDeleteJob = async (jobId) => {
        if (window.confirm('Are you sure you want to delete this job?')) {
            try {
                await api.delete(`/jobs/${jobId}`);
                setJobs(jobs.filter(j => j._id !== jobId));
            } catch (error) {
                console.error('Error deleting job', error);
            }
        }
    };

    const handleEditClick = (job) => {
        setFormData({
            title: job.title,
            location: job.location,
            type: job.type,
            salary: job.salary,
            experienceLevel: job.experienceLevel,
            description: job.description,
            requirements: job.requirements ? job.requirements.join(', ') : ''
        });
        setEditingId(job._id);
        setShowForm(true);
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                ...formData,
                company: user.companyName || user.name,
                requirements: formData.requirements.split(',').map(r => r.trim()).filter(r => r)
            };

            if (editingId) {
                await api.put(`/jobs/${editingId}`, payload);
            } else {
                await api.post('/jobs', payload);
            }
            
            setShowForm(false);
            setEditingId(null);
            setFormData({ title: '', location: '', type: 'Full-time', salary: '', experienceLevel: '', description: '', requirements: '' });
            fetchEmployerData();
        } catch (error) {
            console.error('Error saving job', error);
        }
    };

    if (loading) return <div className="text-center py-3">Loading dashboard...</div>;

    return (
        <div className="page-container container">
            <h1 className="text-primary mb-2">Employer Dashboard</h1>
            <p className="text-secondary mb-3">Manage your job postings and applicants, {user.companyName}.</p>

            <div className="d-flex gap-2 mb-3 border-bottom" style={{ borderBottom: '1px solid #ddd', paddingBottom: '10px' }}>
                <button 
                    className={`btn ${activeTab === 'jobs' ? 'btn-primary' : 'btn-outline'}`}
                    onClick={() => setActiveTab('jobs')}
                >
                    My Job Postings ({jobs.length})
                </button>
                <button 
                    className={`btn ${activeTab === 'applications' ? 'btn-primary' : 'btn-outline'}`}
                    onClick={() => { setActiveTab('applications'); setShowForm(false); }}
                >
                    Applications Received ({applications.length})
                </button>
                <button 
                    className="btn btn-outline ml-auto d-flex align-center gap-1" 
                    style={{ marginLeft: 'auto' }}
                    onClick={() => {
                        setEditingId(null);
                        setFormData({ title: '', location: '', type: 'Full-time', salary: '', experienceLevel: '', description: '', requirements: '' });
                        setShowForm(!showForm);
                        setActiveTab('jobs');
                    }}
                >
                    <PlusCircle size={18} /> {showForm ? 'Cancel' : 'Post New Job'}
                </button>
            </div>

            {activeTab === 'jobs' && (
                <div className="glass-card animate-fade-in">
                    <h3 className="mb-2">Your Active Postings</h3>
                    
                    {showForm && (
                        <div className="mb-4 p-3" style={{ border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-md)', background: 'rgba(255,255,255,0.5)' }}>
                            <h4 className="mb-2">{editingId ? 'Edit Job' : 'Post New Job'}</h4>
                            <form onSubmit={handleFormSubmit} className="d-flex flex-column gap-2">
                                <div className="d-flex gap-2 flex-wrap">
                                    <input type="text" className="form-control flex-1" placeholder="Job Title" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
                                    <input type="text" className="form-control flex-1" placeholder="Location" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} required />
                                </div>
                                <div className="d-flex gap-2 flex-wrap">
                                    <select className="form-control flex-1" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                                        <option value="Full-time">Full-time</option>
                                        <option value="Part-time">Part-time</option>
                                        <option value="Contract">Contract</option>
                                        <option value="Internship">Internship</option>
                                    </select>
                                    <input type="text" className="form-control flex-1" placeholder="Salary (e.g. $80k - $100k)" value={formData.salary} onChange={e => setFormData({...formData, salary: e.target.value})} />
                                    <input type="text" className="form-control flex-1" placeholder="Experience Level" value={formData.experienceLevel} onChange={e => setFormData({...formData, experienceLevel: e.target.value})} />
                                </div>
                                <textarea className="form-control" rows="3" placeholder="Job Description" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} required />
                                <input type="text" className="form-control" placeholder="Requirements (comma separated)" value={formData.requirements} onChange={e => setFormData({...formData, requirements: e.target.value})} />
                                <div className="d-flex justify-end gap-1 mt-1">
                                    <button type="button" className="btn btn-outline" onClick={() => setShowForm(false)}>Cancel</button>
                                    <button type="submit" className="btn btn-primary">{editingId ? 'Update Job' : 'Create Job'}</button>
                                </div>
                            </form>
                        </div>
                    )}

                    {!showForm && jobs.length === 0 ? (
                        <p>You haven't posted any jobs yet.</p>
                    ) : !showForm && (
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ borderBottom: '2px solid var(--primary-light)', textAlign: 'left' }}>
                                        <th style={{ padding: '10px' }}>Job Title</th>
                                        <th style={{ padding: '10px' }}>Type</th>
                                        <th style={{ padding: '10px' }}>Posted On</th>
                                        <th style={{ padding: '10px' }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {jobs.map(job => (
                                        <tr key={job._id} style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '10px', fontWeight: '500' }}>{job.title}</td>
                                            <td style={{ padding: '10px' }}><span className="job-type-badge">{job.type}</span></td>
                                            <td style={{ padding: '10px' }}>{new Date(job.createdAt).toLocaleDateString()}</td>
                                            <td style={{ padding: '10px' }} className="d-flex gap-1">
                                                <button className="btn btn-outline" style={{ padding: '5px', borderRadius: '4px' }} onClick={() => handleEditClick(job)}><Edit size={16} /></button>
                                                <button className="btn btn-danger" style={{ padding: '5px', borderRadius: '4px' }} onClick={() => handleDeleteJob(job._id)}><Trash2 size={16} /></button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            )}

            {activeTab === 'applications' && (
                <div className="glass-card animate-fade-in">
                    <h3 className="mb-2">Candidate Applications</h3>
                    {applications.length === 0 ? (
                        <p>No applications received yet.</p>
                    ) : (
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ borderBottom: '2px solid var(--primary-light)', textAlign: 'left' }}>
                                        <th style={{ padding: '10px' }}>Applicant</th>
                                        <th style={{ padding: '10px' }}>Job Applied For</th>
                                        <th style={{ padding: '10px' }}>Date</th>
                                        <th style={{ padding: '10px' }}>Status</th>
                                        <th style={{ padding: '10px' }}>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {applications.map(app => (
                                        <tr key={app._id} style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '10px' }}>
                                                <strong>{app.applicant?.name}</strong><br/>
                                                <span className="text-secondary" style={{ fontSize: '0.85rem' }}>{app.applicant?.email}</span>
                                            </td>
                                            <td style={{ padding: '10px' }}>{app.job?.title}</td>
                                            <td style={{ padding: '10px' }}>{new Date(app.createdAt).toLocaleDateString()}</td>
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
                                            <td style={{ padding: '10px' }}>
                                                <select 
                                                    className="form-control" 
                                                    style={{ padding: '4px', width: 'auto' }}
                                                    value={app.status}
                                                    onChange={(e) => updateStatus(app._id, e.target.value)}
                                                >
                                                    <option value="Pending">Pending</option>
                                                    <option value="Reviewed">Reviewed</option>
                                                    <option value="Shortlisted">Shortlist</option>
                                                    <option value="Rejected">Reject</option>
                                                </select>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default EmployerDashboard;
