import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Leaf, Map, CheckCircle, BarChart2, Award, User, Menu, X, Sparkles } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { path: '/', label: 'Home', icon: <Leaf size={20} /> },
        { path: '/heatmap', label: 'Heatmap', icon: <Map size={20} /> },
        { path: '/greenpass', label: 'Green Pass', icon: <Sparkles size={20} /> },
        { path: '/verify', label: 'Verify', icon: <CheckCircle size={20} /> },
        { path: '/dashboard', label: 'Dashboard', icon: <BarChart2 size={20} /> },
        { path: '/leaderboard', label: 'Leaderboard', icon: <Award size={20} /> },
    ];

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="nav-container">
                <Link to="/" className="nav-logo">
                    <Leaf className="logo-icon" />
                    <span>GreenZone</span>
                </Link>

                {/* Desktop Menu */}
                <div className="nav-links">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        >
                            {item.icon}
                            <span>{item.label}</span>
                        </NavLink>
                    ))}
                    <Link to="/auth" className="nav-auth-btn">
                        <User size={18} />
                        Login
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="mobile-menu animate-fade-in">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className="mobile-link"
                            onClick={() => setIsOpen(false)}
                        >
                            {item.icon}
                            <span>{item.label}</span>
                        </NavLink>
                    ))}
                    <Link to="/auth" className="mobile-auth-btn" onClick={() => setIsOpen(false)}>
                        Login / Signup
                    </Link>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
