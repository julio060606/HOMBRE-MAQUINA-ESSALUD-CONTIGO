import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Code-splitting por ruta (reduce JS inicial en /modo-senior y mejora FCP/LCP)
const ContigoLandingPage = lazy(() =>
  import('../features/landing/ContigoLandingPage').then(m => ({ default: m.ContigoLandingPage }))
);
const LoginPage = lazy(() =>
  import('../features/auth/LoginPage').then(m => ({ default: m.LoginPage }))
);
const RegisterPage = lazy(() =>
  import('../features/auth/RegisterPage').then(m => ({ default: m.RegisterPage }))
);
const MainLayout = lazy(() =>
  import('../components/layout/MainLayout').then(m => ({ default: m.MainLayout }))
);
const DashboardPage = lazy(() =>
  import('../features/dashboard/DashboardPage').then(m => ({ default: m.DashboardPage }))
);
const AppointmentsPage = lazy(() =>
  import('../features/appointments/AppointmentsPage').then(m => ({ default: m.AppointmentsPage }))
);
const MedicationsPage = lazy(() =>
  import('../features/medications/MedicationsPage').then(m => ({ default: m.MedicationsPage }))
);
const VitalsPage = lazy(() =>
  import('../features/vitals/VitalsPage').then(m => ({ default: m.VitalsPage }))
);
const ReportsPage = lazy(() =>
  import('../features/reports/ReportsPage').then(m => ({ default: m.ReportsPage }))
);
const SettingsPage = lazy(() =>
  import('../features/settings/SettingsPage').then(m => ({ default: m.SettingsPage }))
);
const PatientSimulatorPage = lazy(() =>
  import('../features/simulator/PatientSimulatorPage').then(m => ({ default: m.PatientSimulatorPage }))
);

const RouteFallback: React.FC = () => (
  <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
    <div className="w-8 h-8 border-4 border-[#005CA9] border-t-transparent rounded-full animate-spin" />
  </div>
);

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

const RootRoute: React.FC = () => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : <Navigate to="/landing" replace />;
};

export const AppRoutes: React.FC = () => {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        {/* 00. Ruta Raíz Dinámica */}
        <Route path="/" element={<RootRoute />} />

        {/* 01. Landing Informativa del Producto EsSalud Contigo */}
        <Route path="/landing" element={<ContigoLandingPage />} />

        {/* 02. Acceso Directo Modo Asistivo Adulto Mayor (Zero-Login / Código Familiar) */}
        <Route path="/modo-senior" element={<PatientSimulatorPage />} />

        {/* 03. Autenticación Cuidador */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* 04. Portal Web del Cuidador EsSalud Contigo (Rutas Protegidas con MainLayout) */}
        <Route
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/appointments" element={<AppointmentsPage />} />
          <Route path="/medications" element={<MedicationsPage />} />
          <Route path="/vitals" element={<VitalsPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/patient-simulator" element={<PatientSimulatorPage />} />
        </Route>

        {/* Fallback general */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Suspense>
  );
};
