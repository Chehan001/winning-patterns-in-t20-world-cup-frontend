import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import MatchAnalysis from './pages/MatchAnalysis';
import PlayerStats from './pages/PlayerStats';
import Schedule from './pages/Schedule';

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-dark text-light font-sans antialiased selection:bg-primary selection:text-white">
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/analysis" element={<MatchAnalysis />} />
                    <Route path="/players" element={<PlayerStats />} />
                    <Route path="/schedule" element={<Schedule />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
