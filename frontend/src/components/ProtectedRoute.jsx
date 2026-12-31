import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, role }) {
  const { account, token } = useAuth();
  const location = useLocation();

  if (!token || !account) {
    return <Navigate to={role === 'admin' ? '/admin/login' : '/login'} replace state={{ from: location.pathname }} />;
  }
  if (role && account.role !== role) {
    return <Navigate to={account.role === 'admin' ? '/admin' : '/dashboard'} replace />;
  }
  return children;
}
