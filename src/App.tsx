import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import LandingPage from './pages/LandingPage';
import { LoginPage, SignupPage } from './pages/auth';
import OnboardingPage from './pages/auth/OnboardingPage';

import DashboardLayout from './layouts/DashboardLayout';
import NgoDashboard from './pages/ngo/NgoDashboard';
import NgoMarketplace from './pages/ngo/NgoMarketplace';
import ProjectDetailsPage from './pages/ngo/ProjectDetailsPage';
import NgoApplications from './pages/ngo/NgoApplications';

import CorporateDashboard from './pages/corporate/CorporateDashboard';
import CreateProjectPage from './pages/corporate/CreateProjectPage';
import CorporateApplications from './pages/corporate/CorporateApplications';
import CorporateImpact from './pages/corporate/CorporateImpact';
import AdminDashboard from './pages/admin/AdminDashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<LandingPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="signup" element={<SignupPage />} />
          <Route path="onboarding" element={<OnboardingPage />} />
        </Route>

        <Route path="/ngo" element={<DashboardLayout role="ngo" />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<NgoDashboard />} />
          <Route path="marketplace" element={<NgoMarketplace />} />
          <Route path="marketplace/:id" element={<ProjectDetailsPage />} />
          <Route path="applications" element={<NgoApplications />} />
        </Route>

        <Route path="/corporate" element={<DashboardLayout role="corporate" />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<CorporateDashboard />} />
          <Route path="discover" element={<div className="p-8">Discover (WIP)</div>} />
          <Route path="applications" element={<CorporateApplications />} />
          <Route path="impact" element={<CorporateImpact />} />
          <Route path="create-project" element={<CreateProjectPage />} />
        </Route>

        <Route path="/admin">
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
