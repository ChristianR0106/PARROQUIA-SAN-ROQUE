import { Routes, Route } from 'react-router-dom';
import Home from '../pages/public/Home';
import Calendario from '../pages/public/Calendario';
import Noticias from '../pages/public/Noticias';
import Login from '../pages/auth/Login';
import AdminDashboard from '../pages/admin/AdminDashboard';
import CatequistaDashboard from '../pages/catequista/CatequistaDashboard';
import ProtectedRoute from './ProtectedRoute';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Rutas públicas */}
      <Route path="/" element={<Home />} />
      <Route path="/calendario" element={<Calendario />} />
      <Route path="/noticias" element={<Noticias />} />
      <Route path="/login" element={<Login />} />

      {/* Rutas privadas */}
      <Route
        path="/admin/*"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/catequista/*"
        element={
          <ProtectedRoute allowedRoles={['catequista', 'admin']}>
            <CatequistaDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}