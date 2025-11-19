import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Layout/Navbar';
import Home from './pages/Home';
import RideShare from './pages/RideShare';
import LostFound from './pages/LostFound';
import Profile from './pages/Profile';

import Events from './pages/Events';
import Clubs from './pages/Clubs';
import Messages from './pages/Messages';

const App = () => {
  return (
    <AppProvider>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ride-share" element={<RideShare />} />
          <Route path="/lost-found" element={<LostFound />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/events" element={<Events />} />
          <Route path="/clubs" element={<Clubs />} />
          <Route path="/messages" element={<Messages />} />
        </Routes>
        <Navbar />
      </div>
    </AppProvider>
  );
};

export default App;
