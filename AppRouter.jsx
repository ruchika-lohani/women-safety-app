import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Page imports
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import About from '../pages/About';
import SafetyTips from '../pages/SafetyTips';
import Dashboard from '../pages/Dashboard';
import SelfDefense from '../pages/SelfDefense';
import LegalAssistance from '../pages/LegalAssistance';
import Team from '../pages/Team';
import Support from '../pages/Support';
import Profile from '../pages/Profile';
import ForgotPassword from '../pages/ForgotPassword';

// Error pages
import NotFound from '../pages/errors/NotFound';
import InternalError from '../pages/errors/InternalError';
import FirebaseError from '../pages/errors/FirebaseError';

export default function AppRouter() {
  const { currentUser, loading } = useAuth();
  
  // Show loading spinner while authentication state is being determined
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pink-500"></div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen w-full bg-white">
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={!currentUser ? <Login /> : <Navigate to="/dashboard" />} />
        <Route path="/register" element={!currentUser ? <Register /> : <Navigate to="/dashboard" />} />
        <Route path="/about" element={<About />} />
        <Route path="/team" element={<Team />} />
        <Route path="/support" element={<Support />} />
        <Route path="/forgot-password" element={!currentUser ? <ForgotPassword /> : <Navigate to="/dashboard" />} />
        {/* Protected Routes */}
        <Route path="/dashboard" element={currentUser ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/safety-tips" element={currentUser ? <SafetyTips /> : <Navigate to="/login" />} />
        <Route path="/self-defense" element={currentUser ? <SelfDefense /> : <Navigate to="/login" />} />
        <Route path="/legal-assistance" element={currentUser ? <LegalAssistance /> : <Navigate to="/login" />} />
        <Route path="/profile" element={currentUser ? <Profile /> : <Navigate to="/login" />} />
        {/* Error Routes */}
        <Route path="/error" element={<InternalError />} />
        <Route path="/firebase-error" element={<FirebaseError />} />
        
        {/* 404 Route - Must be last */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}