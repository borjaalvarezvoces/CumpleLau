import React, { useState } from 'react';
import { FaCheckCircle, FaCalendarCheck } from 'react-icons/fa';
import GuestModal from './GuestModal';
import '../styles/attend-button.css';

const AttendButton = () => {
    const [attending, setAttending] = useState(false);
    const [showModal, setShowModal] = useState(false);

    const handleAttendClick = () => {
        if (!attending) {
            setShowModal(true);
        }
    };

    const handleSuccess = () => {
        setAttending(true);
    };

    return (
        <div className="attend-container">
            <button
                className={`attend-btn ${attending ? 'active' : ''}`}
                onClick={handleAttendClick}
                disabled={attending}
            >
                {attending ? (
                    <>
                        <FaCheckCircle className="icon" />
                        <span>¡Confirmado!</span>
                    </>
                ) : (
                    <>
                        <FaCalendarCheck className="icon" />
                        <span>Asistiré</span>
                    </>
                )}
            </button>

            <GuestModal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                onSuccess={handleSuccess}
            />
        </div>
    );
};

export default AttendButton;
