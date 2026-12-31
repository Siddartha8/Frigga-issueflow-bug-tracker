import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { authService } from '../services/issueService';
import { useAuth } from '../context/AuthContext';

export default function AdminLogin() {
  const navigate = useNavigate();
  const { saveSession, logout, account, token } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setSaving(true);
    try {
      const response = await authService.adminLogin(form);
      saveSession(response.data.token, response.data.admin);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Admin login failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card compact">
        <div className="auth-brand"><div className="brand-mark"><ShieldCheck size={20} /></div><strong>IssueFlow Admin</strong></div>
        <h1>Administrator sign in</h1>
        {error && <div className="form-error">{error}</div>}
        <form onSubmit={submit} className="auth-form">
          <label>Admin email<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></label>
          <label>Password<input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required /></label>
          <button className="primary-button" type="submit" disabled={saving}>{saving ? 'Signing in...' : 'Sign in as admin'}</button>
        </form>
        {token && account && (
          <p className="auth-footer">
            Signed in as {account.role === 'admin' ? 'administrator' : 'user'}.
            <Link
              to="/login"
              onClick={logout}
            >
              {' '}Switch to user login
            </Link>
          </p>
        )}
        {!token && (
          <p className="auth-footer">User account? <Link to="/login">Sign in as user</Link></p>
        )}
      </section>
    </main>
  );
}
