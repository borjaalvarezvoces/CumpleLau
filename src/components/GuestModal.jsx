import React, { useState } from 'react';
import { collection, addDoc, serverTimestamp, query, where, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { FaTimes, FaUserCheck } from 'react-icons/fa';
import '../styles/guest-modal.css';

const GuestModal = ({ isOpen, onClose, onSuccess }) => {
    const [name, setName] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        const trimmedName = name.trim();
        if (!trimmedName) return;

        setLoading(true);
        setError(null);

        try {
            // Check for duplicates
            const q = query(collection(db, "guests"), where("name", "==", trimmedName));
            const querySnapshot = await getDocs(q);

            if (!querySnapshot.empty) {
                setError("¡Ese nombre ya está en la lista! Prueba con otro (ej: Laura G.)");
                setLoading(false);
                return;
            }

            await addDoc(collection(db, "guests"), {
                name: trimmedName,
                timestamp: serverTimestamp(),
                deviceUserAgent: navigator.userAgent
            });

            onSuccess();
            onClose();
        } catch (err) {
            console.error("Error adding guest: ", err);
            setError("Hubo un error al guardar. Inténtalo de nuevo.");
            setLoading(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="glass-card modal-content">
                <button className="close-btn" onClick={onClose}><FaTimes /></button>

                <h2>¡Genial! 🎉</h2>
                <p>Escribe tu nombre para apuntarte a la lista.</p>

                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Tu nombre..."
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        disabled={loading}
                        autoFocus
                    />

                    {error && <p className="error-msg">{error}</p>}

                    <button type="submit" className="confirm-btn" disabled={loading || !name.trim()}>
                        {loading ? 'Guardando...' : 'Confirmar Asistencia'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default GuestModal;
