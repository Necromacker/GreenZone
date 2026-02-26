import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Globe, Zap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
    return (
        <div className="home-container">
            <section className="hero">
                <motion.div
                    className="hero-content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="hero-badge">AI-Powered Sustainability</span>
                    <h1>Green<span>Zone</span></h1>
                    <p>
                        The ultimate platform for real-time plantation monitoring and environmental impact verification.
                        Join the movement to re-green our planet.
                    </p>
                    <div className="hero-cta">
                        <Link to="/verify" className="btn-primary">
                            Start Verification <ArrowRight size={20} />
                        </Link>
                        <Link to="/heatmap" className="btn-secondary">
                            View Live Heatmap
                        </Link>
                    </div>
                </motion.div>

                <div className="hero-visual">
                    {/* A placeholder for a 3D Earth or cool graphic */}
                    <div className="sphere-glow"></div>
                </div>
            </section>

            <section className="features">
                <div className="feature-card glass-pane">
                    <Globe className="f-icon" />
                    <h3>Live Heatmap</h3>
                    <p>Real-time satellite data showing vegetation density and carbon sequestration levels.</p>
                </div>
                <div className="feature-card glass-pane">
                    <Zap className="f-icon" />
                    <h3>AI verification</h3>
                    <p>Advanced image recognition to verify plantation growth and health automatically.</p>
                </div>
                <div className="feature-card glass-pane">
                    <Leaf className="f-icon" />
                    <h3>Earn Rewards</h3>
                    <p>Contribute to the environment and earn GreenPoints redeemable with our partners.</p>
                </div>
            </section>
        </div>
    );
};

export default Home;
