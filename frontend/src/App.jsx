import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import CampaignDetailsPage from './pages/CampaignDetailsPage';
import AuthPage from './pages/AuthPage';
import CreateCampaignPage from './pages/CreateCampaignPage';
import DashboardPage from './pages/DashboardPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import { SavedCampaignsProvider } from './context/SavedCampaignsContext';
import { Toaster } from 'react-hot-toast';

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      setCurrentUser(JSON.parse(userInfo));
    }
  }, []);

  const handleAuth = (user) => {
      setCurrentUser(user);
  }

  const handleLogout = () => {
      localStorage.removeItem('userInfo');
      setCurrentUser(null);
  }

  return (
    <div className="font-sans">
        <Toaster position="top-center" reverseOrder={false} />
        <Header user={currentUser} onLogout={handleLogout} />
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/campaign/:id" element={<CampaignDetailsPage currentUser={currentUser} />} />
            <Route path="/login" element={<AuthPage isLogin={true} onAuth={handleAuth} />} />
            <Route path="/signup" element={<AuthPage isLogin={false} onAuth={handleAuth} />} />
            <Route path="/create" element={currentUser ? <CreateCampaignPage currentUser={currentUser} /> : <AuthPage isLogin={true} onAuth={handleAuth} />} />
            <Route path="/dashboard" element={currentUser ? <DashboardPage user={currentUser} /> : <AuthPage isLogin={true} onAuth={handleAuth} />} />
            <Route path="/admin" element={currentUser && currentUser.isAdmin ? <AdminDashboardPage /> : <HomePage />} />
        </Routes>
    </div>
  );
}

export default function Root() {
    return (
        <Router>
            <SavedCampaignsProvider>
                <App />
            </SavedCampaignsProvider>
        </Router>
    )
}
