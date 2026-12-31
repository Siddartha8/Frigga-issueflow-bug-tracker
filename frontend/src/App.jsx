import { Navigate, Route, Routes } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import ProtectedRoute from './components/ProtectedRoute';
import Landing from './pages/Landing';
import Register from './pages/Register';
import Login from './pages/Login';
import AdminLogin from './pages/AdminLogin';
import Dashboard from './pages/Dashboard';
import Issues from './pages/Issues';
import IssueForm from './pages/IssueForm';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';
import AdminIssues from './pages/AdminIssues';
import AdminUsers from './pages/AdminUsers';
import IssueDetails from './pages/IssueDetails';

function AppLayout({ children }) {
  return (
    <div className="app-shell">
      <Sidebar />
      {children}
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/admin/login" element={<AdminLogin />} />

      <Route path="/dashboard" element={<ProtectedRoute role="user"><AppLayout><Dashboard /></AppLayout></ProtectedRoute>} />
      <Route path="/issues" element={<ProtectedRoute role="user"><AppLayout><Issues /></AppLayout></ProtectedRoute>} />
      <Route path="/issues/new" element={<ProtectedRoute role="user"><AppLayout><IssueForm /></AppLayout></ProtectedRoute>} />
      <Route path="/issues/:id" element={<ProtectedRoute role="user"><AppLayout><IssueDetails /></AppLayout></ProtectedRoute>} />
      <Route path="/issues/:id/edit" element={<ProtectedRoute role="user"><AppLayout><IssueForm /></AppLayout></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute role="user"><AppLayout><Profile /></AppLayout></ProtectedRoute>} />

      <Route path="/admin" element={<ProtectedRoute role="admin"><AppLayout><AdminDashboard /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/issues" element={<ProtectedRoute role="admin"><AppLayout><AdminIssues /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/issues/:id" element={<ProtectedRoute role="admin"><AppLayout><IssueDetails admin /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/users" element={<ProtectedRoute role="admin"><AppLayout><AdminUsers /></AppLayout></ProtectedRoute>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
