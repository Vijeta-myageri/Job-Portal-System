import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Briefcase, User, LogOut, Menu } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header className="navbar-container">
            <div className="container d-flex justify-between align-center navbar-content">
                <Link to="/" className="navbar-logo d-flex align-center gap-1">
                    <Briefcase size={28} className="text-primary" />
                    <span className="font-bold text-primary" style={{ fontSize: '1.5rem' }}>JobPortal</span>
                </Link>

                <nav className="navbar-links d-flex align-center gap-2">
                    <Link to="/jobs" className="nav-link">Jobs</Link>
                    
                    {user ? (
                        <>
                            <Link to={`/dashboard/${user.role}`} className="nav-link d-flex align-center gap-1">
                                <User size={18} /> Dashboard
                            </Link>
                            <button onClick={handleLogout} className="btn btn-outline d-flex align-center gap-1" style={{ padding: '6px 12px' }}>
                                <LogOut size={16} /> Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="nav-link">Login</Link>
                            <Link to="/register" className="btn btn-primary">Register</Link>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Navbar;
