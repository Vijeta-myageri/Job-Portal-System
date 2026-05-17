import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { UserPlus } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({ 
        name: '', 
        email: '', 
        password: '', 
        role: 'job_seeker', 
        companyName: '' 
    });
    const [error, setError] = useState('');
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        const res = await register(formData);
        if (res.success) {
            navigate('/');
        } else {
            setError(res.message);
        }
    };

    return (
        <div className="page-container d-flex justify-center align-center">
            <div className="glass-card animate-fade-in" style={{ width: '100%', maxWidth: '500px' }}>
                <div className="text-center mb-2">
                    <UserPlus size={40} className="text-primary mb-1 mx-auto" />
                    <h2 className="text-primary">Create an Account</h2>
                    <p className="text-secondary">Join JobPortal to find or post jobs</p>
                </div>

                {error && <div style={{ color: 'var(--danger)', marginBottom: '15px', textAlign: 'center' }}>{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="d-flex gap-2 mb-2">
                        <label className="d-flex align-center gap-1" style={{ cursor: 'pointer' }}>
                            <input 
                                type="radio" 
                                name="role" 
                                value="job_seeker" 
                                checked={formData.role === 'job_seeker'} 
                                onChange={handleChange} 
                            />
                            <span>I'm a Job Seeker</span>
                        </label>
                        <label className="d-flex align-center gap-1" style={{ cursor: 'pointer' }}>
                            <input 
                                type="radio" 
                                name="role" 
                                value="employer" 
                                checked={formData.role === 'employer'} 
                                onChange={handleChange} 
                            />
                            <span>I'm an Employer</span>
                        </label>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Full Name</label>
                        <input type="text" name="name" className="form-control" placeholder="John Doe" value={formData.name} onChange={handleChange} required />
                    </div>
                    
                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input type="email" name="email" className="form-control" placeholder="john@example.com" value={formData.email} onChange={handleChange} required />
                    </div>
                    
                    {formData.role === 'employer' && (
                        <div className="form-group">
                            <label className="form-label">Company Name</label>
                            <input type="text" name="companyName" className="form-control" placeholder="Acme Corp" value={formData.companyName} onChange={handleChange} required={formData.role === 'employer'} />
                        </div>
                    )}
                    
                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input type="password" name="password" className="form-control" placeholder="Create a strong password" value={formData.password} onChange={handleChange} required />
                    </div>
                    
                    <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px' }}>
                        Register
                    </button>
                </form>

                <p className="text-center mt-2 text-secondary">
                    Already have an account? <Link to="/login" className="text-primary font-bold">Login here</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
