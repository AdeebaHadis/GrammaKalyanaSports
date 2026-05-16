/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import ScorerDashboard from './pages/ScorerDashboard';
import FanScoreboard from './pages/FanScoreboard';
import PlayerArchive from './pages/PlayerArchive';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen bg-black flex items-center justify-center text-primary font-black animate-pulse">LOADING...</div>;
  return user ? <>{children}</> : <Navigate to="/login" />;
}

function AdminRoute({ children }: { children: React.ReactNode }) {
  const { user, isAdmin, loading } = useAuth();
  if (loading) return <div className="min-h-screen bg-black flex items-center justify-center text-primary font-black animate-pulse">LOADING...</div>;
  return user && isAdmin ? <>{children}</> : <Navigate to="/" />;
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/archive" element={<PlayerArchive />} />
          <Route path="/live/:matchId" element={<FanScoreboard />} />
          
          <Route path="/scoring/:matchId" element={
            <PrivateRoute>
              <ScorerDashboard />
            </PrivateRoute>
          } />
          
          <Route path="/admin" element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
