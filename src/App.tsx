import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Inventory } from './components/Inventory';
import { Process } from './components/Process';
import { Agents } from './components/Agents';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { VehiclesPage } from './components/VehiclesPage';
import { AdminPanel } from './components/AdminPanel';

function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Inventory />
      <Process />
      <Agents />
      <Contact />
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Routes>
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/*" element={
            <>
              <Header />
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/vehicles" element={<VehiclesPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
              <Footer />
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;