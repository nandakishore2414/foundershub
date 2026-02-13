import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Landing from './pages/Landing';
import Feed from './pages/Feed';
import Profile from './pages/Profile';
import Upload from './pages/Upload';
import Auth from './pages/Auth';
import BottomNav from './components/BottomNav';

function App() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/auth';
  const isLandingPage = location.pathname === '/';

  // Show navigation on app pages only (not landing or auth)
  const showNav = !isAuthPage && !isLandingPage;

  return (
    <div className="min-h-screen bg-bg-secondary font-sans text-text-primary">
      <div className="max-w-md mx-auto bg-bg-primary min-h-screen shadow-2xl relative overflow-hidden flex flex-col">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/feed" element={<Feed />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/upload" element={<Upload />} />
        </Routes>

        {showNav && <BottomNav />}
      </div>
    </div>
  );
}

export default App;
