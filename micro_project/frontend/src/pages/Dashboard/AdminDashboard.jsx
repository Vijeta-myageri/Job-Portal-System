import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import api from '../../utils/api';
import { Briefcase, Users, FileText, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/admin/stats');
                setStats(response.data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching admin stats', error);
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

    if (loading) return <div className="text-center py-3">Loading dashboard...</div>;

    return (
        <div className="page-container container">
            <h1 className="text-primary mb-2">Admin Dashboard</h1>
            <p className="text-secondary mb-3">Welcome back, {user.name}. Here is the system overview.</p>

            {/* Overview Cards */}
            <div className="d-flex gap-2 flex-wrap mb-3">
                <div className="glass-card flex-1" style={{ minWidth: '200px' }}>
                    <div className="d-flex align-center gap-1 mb-1">
                        <Users className="text-primary" />
                        <h3 className="m-0">Total Users</h3>
                    </div>
                    <h2>{stats?.overview.totalUsers}</h2>
                    <p className="text-secondary" style={{ fontSize: '0.9rem' }}>
                        {stats?.overview.totalJobSeekers} Seekers | {stats?.overview.totalEmployers} Employers
                    </p>
                </div>
                <div className="glass-card flex-1" style={{ minWidth: '200px' }}>
                    <div className="d-flex align-center gap-1 mb-1">
                        <Briefcase className="text-primary" />
                        <h3 className="m-0">Total Jobs</h3>
                    </div>
                    <h2>{stats?.overview.totalJobs}</h2>
                </div>
                <div className="glass-card flex-1" style={{ minWidth: '200px' }}>
                    <div className="d-flex align-center gap-1 mb-1">
                        <FileText className="text-primary" />
                        <h3 className="m-0">Applications</h3>
                    </div>
                    <h2>{stats?.overview.totalApplications}</h2>
                </div>
            </div>

            {/* Charts Section */}
            <div className="d-flex gap-2 flex-wrap mb-3">
                <div className="glass-card flex-1" style={{ minWidth: '300px', height: '400px' }}>
                    <h3 className="mb-2">Jobs by Type</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            data={stats?.charts.jobsByType}
                            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="_id" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="count" fill="var(--primary-color)" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="glass-card flex-1" style={{ minWidth: '300px', height: '400px' }}>
                    <h3 className="mb-2">Applications by Status</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={stats?.charts.applicationsByStatus}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                                outerRadius={100}
                                fill="#8884d8"
                                dataKey="count"
                                nameKey="_id"
                            >
                                {stats?.charts.applicationsByStatus.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Recent Jobs Table */}
            <div className="glass-card">
                <h3 className="mb-2 d-flex align-center gap-1"><Activity size={20} /> Recent Jobs Posted</h3>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid var(--primary-light)', textAlign: 'left' }}>
                                <th style={{ padding: '10px' }}>Job Title</th>
                                <th style={{ padding: '10px' }}>Company</th>
                                <th style={{ padding: '10px' }}>Type</th>
                                <th style={{ padding: '10px' }}>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {stats?.recentJobs.map(job => (
                                <tr key={job._id} style={{ borderBottom: '1px solid #eee' }}>
                                    <td style={{ padding: '10px' }}>{job.title}</td>
                                    <td style={{ padding: '10px' }}>{job.employer?.companyName}</td>
                                    <td style={{ padding: '10px' }}>
                                        <span className="job-type-badge">{job.type}</span>
                                    </td>
                                    <td style={{ padding: '10px' }}>{new Date(job.createdAt).toLocaleDateString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
