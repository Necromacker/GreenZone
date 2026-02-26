import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, Github, MapPin, Key } from 'lucide-react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

const Auth = () => {
    const [mode, setMode] = useState('login'); // login, signup, forgot
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (mode === 'forgot') {
            toast.success("Password reset link sent to your email!");
            setMode('login');
        } else {
            toast.success(mode === 'login' ? "Welcome back!" : "Account created successfully!");
            setTimeout(() => {
                navigate('/dashboard');
            }, 1000);
        }
    };

    return (
        <div className="auth-page">
            <AnimatePresence mode="wait">
                <motion.div
                    key={mode}
                    className="auth-card glass-pane"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                >
                    <div className="auth-header">
                        <h2>
                            {mode === 'login' && 'Login'}
                            {mode === 'signup' && 'Create Account'}
                            {mode === 'forgot' && 'Reset Password'}
                        </h2>
                        <p>
                            {mode === 'login' && 'Enter your credentials to access GreenZone'}
                            {mode === 'signup' && 'Join thousands of environmental warriors'}
                            {mode === 'forgot' && 'We will send a reset link to your email'}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
                        {mode === 'signup' && (
                            <>
                                <div className="input-group">
                                    <User size={18} />
                                    <input type="text" placeholder="Full Name" required />
                                </div>
                                <div className="input-group">
                                    <MapPin size={18} />
                                    <input type="text" placeholder="City" required />
                                </div>
                            </>
                        )}

                        <div className="input-group">
                            <Mail size={18} />
                            <input type="email" placeholder="Email Address" required />
                        </div>

                        {mode !== 'forgot' && (
                            <div className="input-group">
                                <Lock size={18} />
                                <input type="password" placeholder="Password" required />
                            </div>
                        )}

                        {mode === 'login' && (
                            <div className="forgot-link">
                                <button type="button" onClick={() => setMode('forgot')}>Forgot Password?</button>
                            </div>
                        )}

                        <button type="submit" className="auth-submit">
                            {mode === 'login' && 'Sign In'}
                            {mode === 'signup' && 'Sign Up'}
                            {mode === 'forgot' && 'Send Reset Link'}
                            <ArrowRight size={18} />
                        </button>
                    </form>

                    {mode !== 'forgot' && (
                        <>
                            <div className="auth-divider">
                                <span>OR</span>
                            </div>

                            <div className="social-auth">
                                <button className="social-btn"><Github size={20} /> Continue with GitHub</button>
                            </div>
                        </>
                    )}

                    <div className="auth-footer">
                        {mode === 'login' ? (
                            <p>Don't have an account? <button onClick={() => setMode('signup')}>Sign Up</button></p>
                        ) : (
                            <p>Already have an account? <button onClick={() => setMode('login')}>Login</button></p>
                        )}
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
};

export default Auth;
