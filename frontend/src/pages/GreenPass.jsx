import React, { useState } from 'react';
import { Trophy, Gift, Lock, CheckCircle, Share2, Copy, Sparkles, Zap, Leaf } from 'lucide-react';
import toast from 'react-hot-toast';
import './GreenPass.css';

const GREEN_PASS_TIERS = [
    { level: 1, points: 100, reward: "10% Off Amazon Fresh", coupon: "GREEN-AMZ10", icon: <Leaf size={24} /> },
    { level: 2, points: 250, reward: "Eco-Friendly Kit", coupon: "ECO-KIT-FREE", icon: <Gift size={24} /> },
    { level: 3, points: 500, reward: "20% Off Starbucks Brew", coupon: "GREEN-B1G1", icon: <Zap size={24} /> },
    { level: 4, points: 750, reward: "Sustainable Tee", coupon: "TEE-50", icon: <Trophy size={24} /> },
    { level: 5, points: 1000, reward: "25% Off Zomato Eco", coupon: "ZOM-ECO", icon: <Sparkles size={24} /> },
    { level: 6, points: 1250, reward: "Organic Veggie Basket", coupon: "VBASK-75", icon: <Leaf size={24} /> },
    { level: 7, points: 1500, reward: "30% Off Uber Green", coupon: "UB-GRN30", icon: <Zap size={24} /> },
    { level: 8, points: 2000, reward: "Solar Charger Perk", coupon: "SOLAR-PERK", icon: <Trophy size={24} /> }
];

const userStats = {
    points: 840,
    level: 4,
    nextLevelPoints: 1000
};

const GreenPass = () => {
    const [claimed, setClaimed] = useState([]);

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        toast.success("Coupon code copied!");
    };

    const handleClaim = (level) => {
        setClaimed([...claimed, level]);
        toast.success(`Level ${level} reward claimed! Check your email.`);
    };

    const progressPercent = (userStats.points / userStats.nextLevelPoints) * 100;

    return (
        <div className="green-pass-container">
            <div className="green-pass-content">

                {/* Header Section */}
                <header className="pass-header">
                    <div className="user-progress-info">
                        <h1>Green Pass</h1>
                        <p>Unlock rewards by planting trees and earning GreenPoints!</p>
                        <div className="tier-label">Tiers Level {userStats.level} / Premium</div>
                    </div>
                    <div className="points-display">
                        <div className="current-points">{userStats.points}</div>
                        <div className="points-label">Total GreenPoints</div>
                    </div>
                </header>

                {/* Progress Bar Section */}
                <section className="progress-section">
                    <div className="progress-header">
                        <span className="tier-label">Season 1: Evergreen</span>
                        <span className="points-label">{userStats.points} / {userStats.nextLevelPoints} to reach Level 5</span>
                    </div>
                    <div className="progress-bar-container">
                        <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }}></div>
                    </div>
                </section>

                {/* Battle Pass Tiers Grid */}
                <div className="tiers-grid">
                    {GREEN_PASS_TIERS.map((tier) => {
                        const isUnlocked = userStats.points >= tier.points;
                        const isClaimed = claimed.includes(tier.level);

                        return (
                            <div key={tier.level} className={`tier-card ${isUnlocked ? 'unlocked' : 'locked'}`}>
                                <span className="tier-num">Level {tier.level}</span>
                                <div className="tier-icon">
                                    {isUnlocked ? tier.icon : <Lock size={20} />}
                                </div>
                                <h3 className="tier-reward-title">{tier.reward}</h3>

                                {isUnlocked ? (
                                    <>
                                        <div className="coupon-box" onClick={() => copyToClipboard(tier.coupon)}>
                                            {tier.coupon} <Copy size={12} style={{ marginLeft: 4, opacity: 0.6 }} />
                                        </div>
                                        <button
                                            className="claim-btn"
                                            onClick={() => handleClaim(tier.level)}
                                            disabled={isClaimed}
                                        >
                                            {isClaimed ? "Claimed" : "Claim Reward"}
                                        </button>
                                        <div className="tier-status status-unlocked">
                                            <CheckCircle size={12} inline style={{ marginRight: 4 }} /> Unlocked
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <div className="coupon-box">XXXX-XXXX</div>
                                        <button className="claim-btn" disabled>Locked</button>
                                        <div className="tier-status status-locked">
                                            Reach {tier.points} pts
                                        </div>
                                    </>
                                )}
                            </div>
                        );
                    })}
                </div>

            </div>
        </div>
    );
};

export default GreenPass;
