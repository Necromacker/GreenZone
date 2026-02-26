import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, useMap, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Search, MapPin, Navigation, ExternalLink, Layers, Plus, Minus, LocateFixed } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import './Heatmap.css';

// Fix for default marker icon in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const CITY_DATA = {
    "Pune": [
        { name: "Pune Center", pos: [18.5204, 73.8567], aqi: 65 },
        { name: "Kharadi", pos: [18.5538, 73.9458], aqi: 78 },
        { name: "Kothrud", pos: [18.5074, 73.8077], aqi: 48 },
        { name: "Pimpri", pos: [18.6298, 73.7997], aqi: 95 },
        { name: "Viman Nagar", pos: [18.5679, 73.9143], aqi: 56 },
        { name: "Shivaji Nagar", pos: [18.5308, 73.8475], aqi: 70 },
        { name: "Swargate", pos: [18.4967, 73.8410], aqi: 52 },
        { name: "Katraj", pos: [18.4575, 73.8677], aqi: 44 },
        { name: "Hinjewadi", pos: [18.5913, 73.7389], aqi: 65 },
        { name: "Hadapsar", pos: [18.5018, 73.9242], aqi: 82 },
        { name: "Baner", pos: [18.5590, 73.7799], aqi: 58 },
        { name: "Koregaon Park", pos: [18.5362, 73.8940], aqi: 62 },
        { name: "Kalyani Nagar", pos: [18.5463, 73.9033], aqi: 64 },
        { name: "Magarpatta", pos: [18.5135, 73.9252], aqi: 72 },
        { name: "Aundh", pos: [18.5580, 73.8075], aqi: 54 },
        { name: "Pashan", pos: [18.5385, 73.7938], aqi: 46 },
        { name: "Bavdhan", pos: [18.5126, 73.7715], aqi: 42 },
        { name: "Warje", pos: [18.4877, 73.8035], aqi: 55 },
        { name: "Dhayari", pos: [18.4485, 73.8055], aqi: 51 },
        { name: "Sinhagad Road", pos: [18.4715, 73.8125], aqi: 67 },
        { name: "Camp", pos: [18.5167, 73.8792], aqi: 74 },
        { name: "Yerawada", pos: [18.5522, 73.8822], aqi: 88 },
        { name: "Wagholi", pos: [18.5794, 73.9840], aqi: 93 },
        { name: "Kondhwa", pos: [18.4735, 73.8912], aqi: 60 },
        { name: "Bibwewadi", pos: [18.4712, 73.8631], aqi: 56 },
        { name: "Sahakar Nagar", pos: [18.4891, 73.8512], aqi: 48 },
        { name: "Deccan", pos: [18.5144, 73.8444], aqi: 71 },
        { name: "Model Colony", pos: [18.5311, 73.8375], aqi: 61 },
        { name: "Bhosari", pos: [18.6186, 73.8601], aqi: 110 },
        { name: "Chinchwad", pos: [18.6350, 73.7912], aqi: 104 }
    ],
    "Mumbai": [
        { name: "Colaba", pos: [18.9067, 72.8147], aqi: 121 },
        { name: "Nariman Point", pos: [18.9256, 72.8242], aqi: 115 },
        { name: "Marine Drive", pos: [18.9431, 72.8236], aqi: 108 },
        { name: "Fort", pos: [18.9338, 72.8351], aqi: 132 },
        { name: "Byculla", pos: [18.9750, 72.8333], aqi: 145 },
        { name: "Dadar", pos: [19.0178, 72.8478], aqi: 156 },
        { name: "Worli", pos: [19.0167, 72.8167], aqi: 138 },
        { name: "Prabhadevi", pos: [19.0150, 72.8280], aqi: 142 },
        { name: "Bandra West", pos: [19.0544, 72.8401], aqi: 128 },
        { name: "Bandra East", pos: [19.0620, 72.8530], aqi: 152 },
        { name: "Khar", pos: [19.0700, 72.8380], aqi: 130 },
        { name: "Santacruz", pos: [19.0833, 72.8333], aqi: 148 },
        { name: "Vile Parle", pos: [19.1000, 72.8400], aqi: 140 },
        { name: "Andheri West", pos: [19.1200, 72.8300], aqi: 135 },
        { name: "Andheri East", pos: [19.1170, 72.8680], aqi: 168 },
        { name: "Juhu", pos: [19.1000, 72.8260], aqi: 118 },
        { name: "Goregaon", pos: [19.1630, 72.8400], aqi: 154 },
        { name: "Malad", pos: [19.1860, 72.8480], aqi: 162 },
        { name: "Kandivali", pos: [19.2040, 72.8530], aqi: 158 },
        { name: "Borivali", pos: [19.2300, 72.8560], aqi: 144 },
        { name: "Dahisar", pos: [19.2480, 72.8590], aqi: 150 },
        { name: "Kurla", pos: [19.0700, 72.8800], aqi: 182 },
        { name: "Ghatkopar", pos: [19.0850, 72.9080], aqi: 175 },
        { name: "Vikhroli", pos: [19.1150, 72.9280], aqi: 165 },
        { name: "Bhandup", pos: [19.1450, 72.9380], aqi: 158 },
        { name: "Mulund", pos: [19.1720, 72.9460], aqi: 142 },
        { name: "Chembur", pos: [19.0600, 72.9000], aqi: 178 },
        { name: "Mankhurd", pos: [19.0500, 72.9300], aqi: 195 },
        { name: "Sion", pos: [19.0400, 72.8620], aqi: 164 },
        { name: "Mahim", pos: [19.0350, 72.8430], aqi: 152 }
    ],
    "New Delhi": [
        { name: "Connaught Place", pos: [28.6328, 77.2197], aqi: 285 },
        { name: "Chandni Chowk", pos: [28.6600, 77.2300], aqi: 340 },
        { name: "Karol Bagh", pos: [28.6448, 77.1891], aqi: 310 },
        { name: "Laxmi Nagar", pos: [28.6360, 77.2780], aqi: 325 },
        { name: "Rohini", pos: [28.7041, 77.1025], aqi: 295 },
        { name: "Dwarka", pos: [28.5823, 77.0500], aqi: 270 },
        { name: "Saket", pos: [28.5244, 77.2150], aqi: 260 },
        { name: "Hauz Khas", pos: [28.5416, 77.2062], aqi: 255 },
        { name: "Vasant Kunj", pos: [28.5200, 77.1500], aqi: 245 },
        { name: "Greater Kailash", pos: [28.5470, 77.2340], aqi: 258 },
        { name: "Lajpat Nagar", pos: [28.5670, 77.2400], aqi: 290 },
        { name: "Nehru Place", pos: [28.5480, 77.2500], aqi: 305 },
        { name: "Okhla", pos: [28.5500, 77.2800], aqi: 345 },
        { name: "Janakpuri", pos: [28.6200, 77.0800], aqi: 288 },
        { name: "Pitampura", pos: [28.7000, 77.1300], aqi: 298 },
        { name: "Shalimar Bagh", pos: [28.7100, 77.1500], aqi: 312 },
        { name: "Model Town", pos: [28.7000, 77.1900], aqi: 328 },
        { name: "Preet Vihar", pos: [28.6400, 77.2900], aqi: 318 },
        { name: "Mayur Vihar", pos: [28.6000, 77.2900], aqi: 308 },
        { name: "Sarita Vihar", pos: [28.5300, 77.2950], aqi: 334 },
        { name: "Chanakyapuri", pos: [28.5900, 77.1800], aqi: 220 },
        { name: "RK Puram", pos: [28.5600, 77.1700], aqi: 254 },
        { name: "Munirka", pos: [28.5500, 77.1600], aqi: 268 },
        { name: "Malviya Nagar", pos: [28.5300, 77.2000], aqi: 272 },
        { name: "Green Park", pos: [28.5500, 77.2000], aqi: 265 },
        { name: "South Extension", pos: [28.5700, 77.2200], aqi: 282 },
        { name: "Jangpura", pos: [28.5800, 77.2400], aqi: 294 },
        { name: "Nizamuddin", pos: [28.5900, 77.2500], aqi: 315 },
        { name: "Civil Lines", pos: [28.6800, 77.2200], aqi: 320 },
        { name: "Kashmere Gate", pos: [28.6600, 77.2200], aqi: 348 }
    ]
};

const HOTSPOT_DATA = Object.values(CITY_DATA).flat().map((item, idx) => ({
    id: idx + 1,
    ...item
}));

const getAqiColor = (aqi) => {
    if (aqi <= 50) return '#4ade80'; // Good
    if (aqi <= 100) return '#facc15'; // Moderate
    if (aqi <= 150) return '#fb923c'; // Sensitive
    if (aqi <= 200) return '#f87171'; // Unhealthy
    if (aqi <= 300) return '#c084fc'; // Very Unhealthy
    return '#881337'; // Hazardous
};

const getAqiLabel = (aqi) => {
    if (aqi <= 50) return 'Good';
    if (aqi <= 100) return 'Moderate';
    if (aqi <= 150) return 'Sensitive';
    if (aqi <= 200) return 'Unhealthy';
    if (aqi <= 300) return 'Very Unhealthy';
    return 'Hazardous';
};

const getAqiAvatar = (aqi) => {
    if (aqi <= 50) return "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka&mood[]=happy";
    if (aqi <= 100) return "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix";
    if (aqi <= 150) return "https://api.dicebear.com/7.x/avataaars/svg?seed=Max";
    if (aqi <= 200) return "https://api.dicebear.com/7.x/avataaars/svg?seed=Sad";
    return "https://api.dicebear.com/7.x/avataaars/svg?seed=Sick";
};

const MapController = ({ center, zoom }) => {
    const map = useMap();
    useEffect(() => {
        if (center) map.flyTo(center, zoom);
    }, [center, zoom, map]);
    return null;
};

const Heatmap = () => {
    const [searchVal, setSearchVal] = useState('');
    const [mapCenter, setMapCenter] = useState([18.5204, 73.8567]);
    const [mapZoom, setMapZoom] = useState(13);
    const [activeSite, setActiveSite] = useState(HOTSPOT_DATA[1]);
    const [currentTime, setCurrentTime] = useState(new Date());
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!searchVal) return;
        try {
            const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${searchVal}`);
            const data = await response.json();
            if (data && data.length > 0) {
                const { lat, lon } = data[0];
                setMapCenter([parseFloat(lat), parseFloat(lon)]);
                setMapZoom(13);
                toast.success(`Zooming to ${searchVal}`);
            } else {
                toast.error("City not found");
            }
        } catch (error) { toast.error("Search error"); }
    };

    const handlePlantHere = (site) => {
        navigate('/verify', { state: { zone: site } });
    };

    const topThree = [...HOTSPOT_DATA].sort((a, b) => b.aqi - a.aqi).slice(0, 3);

    const createCustomIcon = (aqi) => {
        return L.divIcon({
            className: 'custom-aqi-marker',
            html: `<div class="aqi-marker-inner" style="background-color: ${getAqiColor(aqi)}">${aqi}</div>`,
            iconSize: [32, 32],
            iconAnchor: [16, 16]
        });
    };

    return (
        <div className="aqi-map-dashboard">
            {/* Map Area */}
            <div className="map-view-container">
                <MapContainer center={mapCenter} zoom={mapZoom} zoomControl={false} style={{ height: '100%', width: '100%' }}>
                    <TileLayer
                        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                        attribution='&copy; <a href="https://carto.com/attributions">CARTO</a>'
                    />
                    <MapController center={mapCenter} zoom={mapZoom} />

                    {HOTSPOT_DATA.map(point => (
                        <React.Fragment key={point.id}>
                            {/* Heatmap Glow Effect */}
                            <Circle
                                center={point.pos}
                                radius={800}
                                pathOptions={{
                                    fillColor: getAqiColor(point.aqi),
                                    fillOpacity: 0.15,
                                    color: 'transparent'
                                }}
                            />
                            <Marker
                                position={point.pos}
                                icon={createCustomIcon(point.aqi)}
                                eventHandlers={{
                                    click: () => setActiveSite(point),
                                    mouseover: (e) => e.target.openPopup()
                                }}
                            >
                                <Popup closeButton={false} className="aqi-mini-popup">
                                    <div className="marker-popup-card">
                                        <strong>{point.name}</strong>
                                        <div className="popup-aqi-row">
                                            <span style={{ color: getAqiColor(point.aqi) }}>AQI {point.aqi}</span>
                                        </div>
                                        <button className="popup-plant-btn" onClick={() => handlePlantHere(point)}>
                                            Plant Here
                                        </button>
                                    </div>
                                </Popup>
                            </Marker>
                        </React.Fragment>
                    ))}
                </MapContainer>

                {/* Floating Search Bar */}
                <div className="floating-top-right">
                    <div className="map-search-wrapper">
                        <Search size={18} className="search-icon" />
                        <form onSubmit={handleSearch}>
                            <input
                                type="text"
                                placeholder="Search location..."
                                value={searchVal}
                                onChange={(e) => setSearchVal(e.target.value)}
                            />
                        </form>
                        <LocateFixed size={18} className="locate-icon" />
                    </div>
                </div>

                {/* Left Floating Info Panel */}
                <aside className="aqi-floating-panel glass-pane custom-scrollbar">
                    <div className="panel-header">
                        <div className="panel-title-row">
                            <span className="aqi-logo-mini">AQI</span>
                            <h2>Air Quality Map</h2>
                        </div>
                        <div className="panel-location">
                            <MapPin size={16} color="var(--primary)" />
                            <div className="loc-text">
                                <h3>{activeSite?.name || 'Loading...'}</h3>
                            </div>
                        </div>
                    </div>

                    <div className="aqi-status-display">
                        <div className="aqi-index-label">
                            <Layers size={14} /> AQI Near Me
                        </div>
                        <div className="aqi-main-row">
                            <div className="aqi-large">{activeSite?.aqi || '--'}</div>
                            <div className="aqi-avatar">
                                <img src={getAqiAvatar(activeSite?.aqi || 0)} alt="AQI Avatar" />
                            </div>
                        </div>
                        <button className="sidebar-plant-btn" onClick={() => handlePlantHere(activeSite)}>
                            Plant Here <Navigation size={14} />
                        </button>
                    </div>

                    <div className="top-spots-card">
                        <h4>Top 3 Pollution Hotspots</h4>
                        <div className="spots-list">
                            {topThree.map((spot, idx) => (
                                <div key={spot.id} className="spot-item" onClick={() => { setActiveSite(spot); setMapCenter(spot.pos); }}>
                                    <span className="spot-rank">#{idx + 1}</span>
                                    <span className="spot-name">{spot.name}</span>
                                    <span className="spot-aqi" style={{ color: getAqiColor(spot.aqi) }}>{spot.aqi}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="metrics-list">
                        <div className="metric-item">
                            <div className="m-info-row">
                                <span className="m-label">PM2.5 <ExternalLink size={10} /></span>
                                <span className="m-value">14 <span>μg/m³</span></span>
                            </div>
                            <div className="m-bar-container"><div className="m-bar-fill" style={{ width: '30%', backgroundColor: '#4ade80' }}></div></div>
                            <p className="gas-desc">Fine particles that can penetrate deep into lungs.</p>
                        </div>
                        <div className="metric-item">
                            <div className="m-info-row">
                                <span className="m-label">PM10 <ExternalLink size={10} /></span>
                                <span className="m-value">16 <span>μg/m³</span></span>
                            </div>
                            <div className="m-bar-container"><div className="m-bar-fill" style={{ width: '40%', backgroundColor: '#4ade80' }}></div></div>
                            <p className="gas-desc">Coarse dust particles like pollen or mold.</p>
                        </div>
                    </div>


                </aside>

                {/* Bottom Right Controls */}
                <div className="floating-bottom-right">
                    <div className="map-util-btns">
                        <button className="util-btn"><Plus size={18} /></button>
                        <button className="util-btn"><Minus size={18} /></button>
                        <button className="util-btn active"><LocateFixed size={18} /></button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Heatmap;
