import React from 'react';
import Carousel from './components/Carousel';
import AttendButton from './components/AttendButton';
import InfoSection from './components/InfoSection';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Carousel />

      <main className="content-container">
        <div className="action-area">
          <AttendButton />
        </div>

        <div className="info-area">
          <h1>Cumpleaños de Lau</h1>
          <p className="subtitle">¡Ven a celebrar con nosotros!</p>

          <InfoSection title="¿Cuándo?" icon="calendar">
            <p>Sábado, 20 de Octubre</p>
            <p>20:00 - 02:00</p>
          </InfoSection>

          <InfoSection title="¿Dónde?" icon="location">
            <p>Calle Falsa 123</p>
            <p>Madrid, España</p>
            <a href="#" className="map-link">Ver en mapa</a>
          </InfoSection>
        </div>
      </main>
    </div>
  );
}

export default App;
