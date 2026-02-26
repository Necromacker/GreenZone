import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TreePine, Zap, Award, Target, TrendingUp, Calendar, CheckCircle, AlertTriangle, Camera } from 'lucide-react';
import toast from 'react-hot-toast';
import './Dashboard.css';

const CHART_DATA = [
    { name: 'Jan', count: 4 },
    { name: 'Feb', count: 7 },
    { name: 'Mar', count: 5 },
    { name: 'Apr', count: 8 },
    { name: 'May', count: 12 },
    { name: 'Jun', count: 15 },
];

const MY_TREES = [
    {
        id: 1,
        type: 'Neem',
        zone: 'Delhi Green Belt',
        date: '20 Feb 2026',
        status: 'Healthy',
        nextCheck: 'Today',
        image: 'https://images.unsplash.com/photo-1597002235213-91b5c49e2954?auto=format&fit=crop&w=200&q=80'
    },
    {
        id: 2,
        type: 'Peepal',
        zone: 'Mumbai Sanctuary',
        date: '12 Jan 2026',
        status: 'Needs attention',
        nextCheck: '5 Mar 2026',
        image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=200&q=80'
    }
];

const Dashboard = () => {
    const [showMaintenance, setShowMaintenance] = useState(false);
    const [selectedTree, setSelectedTree] = useState(null);
    const [maintenanceStep, setMaintenanceStep] = useState(1);

    const handleCheckIn = (tree) => {
        setSelectedTree(tree);
        setShowMaintenance(true);
        setMaintenanceStep(1);
    };

    const completeMaintenance = () => {
        toast.promise(
            new Promise((resolve) => setTimeout(resolve, 2000)),
            {
                loading: 'Updating tree status...',
                success: 'Maintenance recorded! +10 Points.',
                error: 'Update failed.'
            }
        );
        setShowMaintenance(false);
    };

    return (
        <div className="dashboard-page">
            <div className="dash-container">
                <header className="dash-header">
                    <div>
                        <h1>Impact Dashboard</h1>
                        <p>Welcome back, Environmental Champion!</p>
                    </div>
                    <div className="points-badge">
                        <Zap size={18} fill="currentColor" />
                        <span>1,240 GreenPoints</span>
                    </div>
                </header>

                <div className="stats-grid">
                    <div className="stat-card glass-pane">
                        <TreePine className="card-icon" />
                        <div className="card-info">
                            <h3>24</h3>
                            <span className="label">Trees Planted</span>
                        </div>
                        <div className="trend positive">
                            <TrendingUp size={14} /> +12%
                        </div>
                    </div>
                    <div className="stat-card glass-pane">
                        <Award className="card-icon" />
                        <div className="card-info">
                            <h3>#142</h3>
                            <span className="label">Global Rank</span>
                        </div>
                    </div>
                    <div className="stat-card glass-pane">
                        <Target className="card-icon" />
                        <div className="card-info">
                            <h3>420kg</h3>
                            <span className="label">CO₂ Contribution</span>
                        </div>
                    </div>
                    <div className="stat-card glass-pane">
                        <Calendar className="card-icon" />
                        <div className="card-info">
                            <h3>Mar 02</h3>
                            <span className="label">Next Maintenance</span>
                        </div>
                    </div>
                </div>

                <div className="dashboard-content-grid">
                    <div className="main-stats glass-pane">
                        <h3>Monthly Contribution</h3>
                        <div className="chart-wrapper" style={{ height: '300px', marginTop: '20px' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={CHART_DATA}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" vertical={false} />
                                    <XAxis dataKey="name" stroke="#94a3b8" />
                                    <YAxis stroke="#94a3b8" />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
                                        itemStyle={{ color: '#10b981' }}
                                    />
                                    <Bar dataKey="count" fill="#10b981" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="my-trees-section glass-pane">
                        <div className="section-header">
                            <h3>My Trees</h3>
                            <button className="view-all">View All</button>
                        </div>
                        <div className="tree-list">
                            {MY_TREES.map(tree => (
                                <div key={tree.id} className="tree-card">
                                    <img src={tree.image} alt={tree.type} />
                                    <div className="tree-details">
                                        <div className="tree-main">
                                            <strong>{tree.type} Sapling</strong>
                                            <span>{tree.zone}</span>
                                        </div>
                                        <div className="tree-meta">
                                            <span className={`status-tag ${tree.status.toLowerCase().replace(' ', '-')}`}>
                                                {tree.status === 'Healthy' ? <CheckCircle size={12} /> : <AlertTriangle size={12} />}
                                                {tree.status}
                                            </span>
                                            <span className="date-tag">{tree.date}</span>
                                        </div>
                                        {tree.nextCheck === 'Today' ? (
                                            <button className="checkin-btn pulse-glow" onClick={() => handleCheckIn(tree)}>
                                                Check-in Required
                                            </button>
                                        ) : (
                                            <span className="next-check">Next check: {tree.nextCheck}</span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Maintenance Modal */}
            {showMaintenance && (
                <div className="modal-overlay">
                    <div className="modal-content glass-pane">
                        <div className="modal-header">
                            <h3>Maintenance Check-in</h3>
                            <button onClick={() => setShowMaintenance(false)}>×</button>
                        </div>
                        <div className="modal-body">
                            {maintenanceStep === 1 ? (
                                <div className="maintenance-step">
                                    <p>Please revisit the location and capture a live photo of your {selectedTree?.type} sapling.</p>
                                    <div className="mock-camera">
                                        <Camera size={48} color="var(--primary)" />
                                        <span>Click to open camera</span>
                                    </div>
                                    <button className="btn-primary" style={{ marginTop: '20px' }} onClick={() => setMaintenanceStep(2)}>Capture & Continue</button>
                                </div>
                            ) : (
                                <div className="maintenance-step">
                                    <p>How is the sapling's current condition?</p>
                                    <div className="condition-options">
                                        <button className="cond-opt">Healthy</button>
                                        <button className="cond-opt">Needs attention</button>
                                        <button className="cond-opt">Damaged / Dead</button>
                                    </div>
                                    <button className="btn-primary" style={{ marginTop: '20px', width: '100%' }} onClick={completeMaintenance}>Update Status</button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
