import React from 'react';
import { FaMapMarkerAlt, FaCalendarAlt, FaInfoCircle } from 'react-icons/fa';
import '../styles/info-section.css';

const getIcon = (type) => {
    switch (type) {
        case 'location': return <FaMapMarkerAlt />;
        case 'calendar': return <FaCalendarAlt />;
        default: return <FaInfoCircle />;
    }
};

const InfoSection = ({ title, icon, children }) => {
    return (
        <div className="glass-card info-card">
            <div className="card-header">
                <span className="card-icon">{getIcon(icon)}</span>
                <h3>{title}</h3>
            </div>
            <div className="card-content">
                {children}
            </div>
        </div>
    );
};

export default InfoSection;
