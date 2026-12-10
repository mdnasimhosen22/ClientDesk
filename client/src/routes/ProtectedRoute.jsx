import { Navigate, Outlet, useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import Loader from '../components/common/Loader';

// action দিলে (যেমন 'users:manage') শুধু সেই permission থাকলে ঢুকতে দেয়
export default function ProtectedRoute({ action }) {
  const { user, loading, can } = useAuth();
  const location = useLocation();

  if (loading) return <Loader />;
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  if (action && !can(action)) return <Navigate to="/" replace />;
  return <Outlet />;
}
