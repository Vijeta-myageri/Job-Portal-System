import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';

const ApplyJob = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(null);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        resumeUrl: '',
        skills: '',
        experience: '',
        coverLetter: ''
    });

    useEffect(() => {
        // Pre-fill user data if available
        if (user) {
            setFormData(prev => ({
                ...prev,
                name: user.name || '',
                email: user.email || '',
                resumeUrl: user.resume || '',
                skills: user.skills ? user.skills.join(', ') : '',
                experience: user.experience || ''
            }));
        }

        const fetchJob = async () => {
            try {
                const response = await api.get(`/jobs/${id}`);
                setJob(response.data);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching job', err);
                setError('Failed to load job details.');
                setLoading(false);
            }
        };
        fetchJob();
    }, [id, user]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError(null);

        try {
            // We pass the full form data. The backend will handle the application 
            // and optionally update the user profile.
            await api.post(`/applications/${id}`, {
                ...formData,
                skills: formData.skills.split(',').map(s => s.trim()).filter(s => s)
            });
            setSuccess(true);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to submit application. You may have already applied.');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div className="page-container container text-center py-4">Loading application form...</div>;
    if (!job) return <div className="page-container container text-center py-4">Job not found.</div>;

    if (success) {
        return (
            <div className="page-container container animate-fade-in text-center py-5">
                <div className="glass-card d-inline-block p-5 text-center mx-auto" style={{ maxWidth: '500px' }}>
                    <CheckCircle size={64} className="text-primary mb-3 mx-auto" />
                    <h2 className="mb-2">Application Submitted!</h2>
                    <p className="text-secondary mb-4">You have successfully applied for the <strong>{job.title}</strong> position at {job.company}.</p>
                    <Link to="/jobs" className="btn btn-primary">Browse More Jobs</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="page-container container animate-fade-in" style={{ maxWidth: '800px' }}>
            <Link to={`/jobs/${id}`} className="btn btn-outline d-inline-flex align-center gap-1 mb-3">
                <ArrowLeft size={16} /> Back to Job Details
            </Link>

            <div className="glass-card p-4">
                <h1 className="mb-1">Apply for {job.title}</h1>
                <p className="text-secondary mb-4">{job.company} • {job.location}</p>

                {error && <div className="alert alert-danger mb-3" style={{ color: 'red', padding: '10px', backgroundColor: '#ffeaea', borderRadius: '5px' }}>{error}</div>}

                <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
                    <div className="d-flex gap-3 flex-wrap">
                        <div className="form-group flex-1">
                            <label className="form-label">Full Name</label>
                            <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} required />
                        </div>
                        <div className="form-group flex-1">
                            <label className="form-label">Email Address</label>
                            <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="d-flex gap-3 flex-wrap">
                        <div className="form-group flex-1">
                            <label className="form-label">Phone Number</label>
                            <input type="tel" name="phone" className="form-control" value={formData.phone} onChange={handleChange} />
                        </div>
                        <div className="form-group flex-1">
                            <label className="form-label">Years of Experience</label>
                            <input type="number" name="experience" className="form-control" value={formData.experience} onChange={handleChange} min="0" required />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Resume URL (Link to Google Drive, Dropbox, etc.)</label>
                        <input type="url" name="resumeUrl" className="form-control" value={formData.resumeUrl} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Skills (Comma separated)</label>
                        <input type="text" name="skills" className="form-control" placeholder="e.g. JavaScript, React, Python" value={formData.skills} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Cover Letter</label>
                        <textarea name="coverLetter" className="form-control" rows="5" placeholder="Why are you a good fit for this role?" value={formData.coverLetter} onChange={handleChange} required></textarea>
                    </div>

                    <div className="d-flex justify-between align-center mt-3 border-top pt-3">
                        <p className="text-secondary small m-0">Please review your application before submitting.</p>
                        <button type="submit" className="btn btn-primary" disabled={submitting}>
                            {submitting ? 'Submitting...' : 'Submit Application'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ApplyJob;
