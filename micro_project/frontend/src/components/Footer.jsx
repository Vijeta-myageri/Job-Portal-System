import React from 'react';

const Footer = () => {
    return (
        <footer style={{ background: '#001f3f', color: '#fff', padding: '40px 0', marginTop: 'auto' }}>
            <div className="container">
                <div className="d-flex justify-between" style={{ flexWrap: 'wrap', gap: '30px' }}>
                    <div style={{ flex: '1 1 300px' }}>
                        <h3 className="mb-1" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>JobPortal System</h3>
                        <p style={{ color: '#a0aabf' }}>
                            A premium and professional platform connecting job seekers with top employers globally. Designed for modern careers.
                        </p>
                    </div>
                    <div style={{ flex: '1 1 200px' }}>
                        <h4 className="mb-1">Quick Links</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <li><a href="/" style={{ color: '#a0aabf' }}>Home</a></li>
                            <li><a href="/jobs" style={{ color: '#a0aabf' }}>Search Jobs</a></li>
                            <li><a href="/login" style={{ color: '#a0aabf' }}>Login</a></li>
                        </ul>
                    </div>
                    <div style={{ flex: '1 1 200px' }}>
                        <h4 className="mb-1">Contact</h4>
                        <p style={{ color: '#a0aabf', marginBottom: '5px' }}>Email: support@jobportal.com</p>
                        <p style={{ color: '#a0aabf' }}>Phone: +1 234 567 8900</p>
                    </div>
                </div>
                <div className="text-center mt-2" style={{ borderTop: '1px solid #1a365d', paddingTop: '20px', color: '#a0aabf', fontSize: '0.9rem' }}>
                    &copy; {new Date().getFullYear()} JobPortal System. All rights reserved. (BDA Micro Project)
                </div>
            </div>
        </footer>
    );
};

export default Footer;
