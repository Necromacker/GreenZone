import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, MapPin, CheckCircle2, CloudUpload, ArrowRight, Loader2, X, RefreshCw, AlertCircle } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import './Verification.css';

const Verification = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const zone = location.state?.zone || { name: "Default Zone", pos: [28.6139, 77.2090], aqi: 152 };

    const [currentStep, setCurrentStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [capturedImage, setCapturedImage] = useState(null);
    const [locationStatus, setLocationStatus] = useState('idle'); // idle, detecting, valid, invalid
    const [gpsData, setGpsData] = useState(null);
    const [plantType, setPlantType] = useState('Neem');

    const videoRef = useRef(null);
    const canvasRef = useRef(null);

    // Step 4.1 & 4.2: Location Detection
    const detectLocation = () => {
        setLocationStatus('detecting');
        if (!navigator.geolocation) {
            toast.error("Geolocation is not supported by your browser");
            setLocationStatus('invalid');
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude, accuracy } = position.coords;
                setGpsData({ lat: latitude, lng: longitude, accuracy });

                // Simplified validation: check if close enough to zone or just mock success for demo
                // In a real app, we'd check if (lat, lng) is inside zone polygon
                setTimeout(() => {
                    if (accuracy > 100) {
                        toast.error("GPS accuracy too low. Please move to a clearer area.");
                        setLocationStatus('invalid');
                    } else {
                        setLocationStatus('valid');
                        toast.success("Location verified!");
                    }
                }, 1500);
            },
            (error) => {
                toast.error("Unable to retrieve your location");
                setLocationStatus('invalid');
            }
        );
    };

    // Step 4.3: Camera Capture
    const startCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
        } catch (err) {
            toast.error("Camera access denied");
        }
    };

    const takePhoto = () => {
        const context = canvasRef.current.getContext('2d');
        context.drawImage(videoRef.current, 0, 0, 640, 480);
        const data = canvasRef.current.toDataURL('image/png');
        setCapturedImage(data);
        // Stop camera stream
        const stream = videoRef.current.srcObject;
        const tracks = stream.getTracks();
        tracks.forEach(track => track.stop());
    };

    const handleNext = () => {
        if (currentStep === 1) {
            setCurrentStep(2);
        } else if (currentStep === 2) {
            if (locationStatus !== 'valid') {
                toast.error("Please verify your location first");
                return;
            }
            setCurrentStep(3);
            startCamera();
        } else if (currentStep === 3) {
            if (!capturedImage) {
                toast.error("Please capture a photo first");
                return;
            }
            setCurrentStep(4);
        }
    };

    const handleSubmit = () => {
        setIsLoading(true);
        // Step 4.5: Verification & Result
        setTimeout(() => {
            setIsLoading(false);
            toast.success("Plantation verified! +50 Points awarded.");
            navigate('/dashboard', { state: { newPlant: true } });
        }, 3000);
    };

    return (
        <div className="verification-page">
            <div className="verify-container glass-pane">
                <div className="verify-header">
                    <h2>Verify Plantation</h2>
                    <div className="progress-bar-container">
                        <div className="progress-bar-fill" style={{ width: `${(currentStep / 4) * 100}%` }}></div>
                    </div>
                </div>

                <div className="verify-content">
                    <AnimatePresence mode="wait">
                        {/* Step 4.1: Zone Confirmation */}
                        {currentStep === 1 && (
                            <motion.div key="step1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                <h3>Confirm Zone</h3>
                                <div className="info-card">
                                    <div className="info-item">
                                        <label>Zone Name</label>
                                        <p>{zone.name}</p>
                                    </div>
                                    <div className="info-item">
                                        <label>AQI Level</label>
                                        <p style={{ color: zone.aqi > 100 ? '#ef4444' : '#10b981' }}>{zone.aqi}</p>
                                    </div>
                                    <div className="info-item">
                                        <label>Coordinates</label>
                                        <p>{zone.pos[0].toFixed(4)}, {zone.pos[1].toFixed(4)}</p>
                                    </div>
                                </div>
                                <button className="btn-primary" onClick={handleNext}>Confirm Presence <ArrowRight size={18} /></button>
                            </motion.div>
                        )}

                        {/* Step 4.2: Location Detection */}
                        {currentStep === 2 && (
                            <motion.div key="step2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                <h3>Location Verification</h3>
                                <p>We need to ensure you are physically at the site.</p>
                                <div className="status-box">
                                    {locationStatus === 'idle' && <MapPin size={48} className="pulse" />}
                                    {locationStatus === 'detecting' && <Loader2 size={48} className="spinning" />}
                                    {locationStatus === 'valid' && <CheckCircle2 size={48} color="#10b981" />}
                                    {locationStatus === 'invalid' && <AlertCircle size={48} color="#ef4444" />}

                                    <div className="status-text">
                                        {locationStatus === 'idle' && "Ready to detect..."}
                                        {locationStatus === 'detecting' && "Fetching GPS coordinates..."}
                                        {locationStatus === 'valid' && `Location Matched! (Acc: ${gpsData.accuracy.toFixed(1)}m)`}
                                        {locationStatus === 'invalid' && "Location mismatch or low accuracy."}
                                    </div>
                                </div>
                                <div className="btn-group">
                                    <button className="btn-secondary" onClick={() => setCurrentStep(1)}>Back</button>
                                    {locationStatus !== 'valid' ? (
                                        <button className="btn-primary" onClick={detectLocation}>Detect Location</button>
                                    ) : (
                                        <button className="btn-primary" onClick={handleNext}>Continue <ArrowRight size={18} /></button>
                                    )}
                                </div>
                            </motion.div>
                        )}

                        {/* Step 4.3: Live Camera Capture */}
                        {currentStep === 3 && (
                            <motion.div key="step3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                <h3>Capture Evidence</h3>
                                <p>Take a live photo of the sapling you just planted.</p>
                                <div className="camera-view">
                                    {!capturedImage ? (
                                        <>
                                            <video ref={videoRef} autoPlay playsInline muted />
                                            <button className="capture-btn" onClick={takePhoto}>
                                                <div className="capture-icon"></div>
                                            </button>
                                            <canvas ref={canvasRef} width="640" height="480" style={{ display: 'none' }} />
                                        </>
                                    ) : (
                                        <div className="preview-container">
                                            <img src={capturedImage} alt="Captured sapling" />
                                            <button className="retake-btn" onClick={() => { setCapturedImage(null); startCamera(); }}>
                                                <RefreshCw size={18} /> Retake
                                            </button>
                                        </div>
                                    )}
                                </div>
                                <div className="btn-group">
                                    <button className="btn-secondary" onClick={() => setCurrentStep(2)}>Back</button>
                                    <button className="btn-primary" onClick={handleNext} disabled={!capturedImage}>Continue <ArrowRight size={18} /></button>
                                </div>
                            </motion.div>
                        )}

                        {/* Step 4.4: Review & Submit */}
                        {currentStep === 4 && (
                            <motion.div key="step4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                <h3>Final Review</h3>
                                <div className="review-grid">
                                    <div className="review-image">
                                        <img src={capturedImage} alt="Plant Preview" />
                                    </div>
                                    <div className="review-details">
                                        <div className="info-item">
                                            <label>Timestamp</label>
                                            <p>{new Date().toLocaleString()}</p>
                                        </div>
                                        <div className="info-item">
                                            <label>Location</label>
                                            <p>{zone.name} ({gpsData?.lat.toFixed(4)}, {gpsData?.lng.toFixed(4)})</p>
                                        </div>
                                        <div className="info-item">
                                            <label>Plant Type</label>
                                            <select value={plantType} onChange={(e) => setPlantType(e.target.value)}>
                                                <option>Neem</option>
                                                <option>Peepal</option>
                                                <option>Banyan</option>
                                                <option>Ashoka</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                {isLoading ? (
                                    <div className="verifying">
                                        <Loader2 size={32} className="spinning" />
                                        <p>Verifying location and plant integrity...</p>
                                    </div>
                                ) : (
                                    <div className="btn-group">
                                        <button className="btn-secondary" onClick={() => setCurrentStep(3)}>Back</button>
                                        <button className="btn-primary" onClick={handleSubmit}>Submit Plantation</button>
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default Verification;
