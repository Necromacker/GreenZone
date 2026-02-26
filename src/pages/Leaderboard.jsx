import React, { useState } from 'react';
import { Award, TrendingUp, Filter, MapPin, Globe, Trophy } from 'lucide-react';
import './Leaderboard.css';

const MOCK_LEADERS = [
    { rank: 1, name: 'Arjun Mehta', location: 'Mumbai', points: 4500, avatar: 'AM', trees: 156 },
    { rank: 2, name: 'Sanya Sharma', location: 'Delhi', points: 4230, avatar: 'SS', trees: 142 },
    { rank: 3, name: 'Rahul V.', location: 'Bangalore', points: 3910, avatar: 'RV', trees: 128 },
    { rank: 4, name: 'Kritika Singh', location: 'Kolkata', points: 3500, avatar: 'KS', trees: 110 },
    { rank: 5, name: 'David Miller', location: 'Pune', points: 3120, avatar: 'DM', trees: 95 },
    { rank: 6, name: 'Priya Iyer', location: 'Chennai', points: 2800, avatar: 'PI', trees: 88 },
];

const ZONE_RANKING = [
    { zone: 'Delhi Green Belt', count: 12500, status: 'Active' },
    { zone: 'Bangalore Park', count: 9800, status: 'Growing' },
    { zone: 'Mumbai Sanctuary', count: 8200, status: 'Critical' },
    { zone: 'Kolkata Wetlands', count: 7400, status: 'Improving' },
];

const Leaderboard = () => {
    const [view, setView] = useState('global');

    return (
        <div className="leaderboard-page">
            <div className="lead-container">
                <header className="lead-header">
                    <h1>Community <span>Leaderboard</span></h1>
                    <p>Recognizing our top environmental contributors</p>
                </header>

                <div className="tab-switcher glass-pane">
                    <button className={view === 'global' ? 'active' : ''} onClick={() => setView('global')}>
                        <Globe size={18} /> Global Ranking
                    </button>
                    <button className={view === 'zone' ? 'active' : ''} onClick={() => setView('zone')}>
                        <MapPin size={18} /> Zone Ranking
                    </button>
                </div>

                {view === 'global' ? (
                    <>
                        <div className="top-three">
                            {MOCK_LEADERS.slice(0, 3).map((player, idx) => (
                                <div key={player.rank} className={`podium-card glass-pane pos-${player.rank}`}>
                                    <div className="rank-badge">
                                        {player.rank === 1 && <Award size={24} color="#ffd700" />}
                                        {player.rank === 2 && <Award size={24} color="#c0c0c0" />}
                                        {player.rank === 3 && <Award size={24} color="#cd7f32" />}
                                    </div>
                                    <div className="p-avatar">{player.avatar}</div>
                                    <h3>{player.name}</h3>
                                    <p>{player.location}</p>
                                    <div className="p-stats">
                                        <div className="p-points">{player.points} pts</div>
                                        <div className="p-trees">{player.trees} trees</div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="lead-table-wrapper glass-pane">
                            <table className="lead-table">
                                <thead>
                                    <tr>
                                        <th>Rank</th>
                                        <th>Contributor</th>
                                        <th>Location</th>
                                        <th>Trees</th>
                                        <th>GreenPoints</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {MOCK_LEADERS.map((player) => (
                                        <tr key={player.rank}>
                                            <td className="t-rank">#{player.rank}</td>
                                            <td className="t-user">
                                                <div className="t-avatar">{player.avatar}</div>
                                                <span>{player.name}</span>
                                            </td>
                                            <td>{player.location}</td>
                                            <td>{player.trees}</td>
                                            <td className="t-pts">{player.points}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                ) : (
                    <div className="zone-ranking-grid">
                        {ZONE_RANKING.map((zone, idx) => (
                            <div key={zone.zone} className="zone-rank-card glass-pane">
                                <div className="z-rank">#{idx + 1}</div>
                                <div className="z-info">
                                    <h3>{zone.zone}</h3>
                                    <div className="z-stats">
                                        <div className="z-stat">
                                            <TrendingUp size={16} />
                                            <span>{zone.count.toLocaleString()} Plantations</span>
                                        </div>
                                        <span className={`z-status ${zone.status.toLowerCase()}`}>{zone.status}</span>
                                    </div>
                                </div>
                                <div className="z-progress-bg">
                                    <div className="z-progress-fill" style={{ width: `${100 - (idx * 15)}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Leaderboard;
