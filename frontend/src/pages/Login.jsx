import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bug } from 'lucide-react';
import { authService } from '../services/issueService';
import { useAuth } from '../context/AuthContext';

export default function Login() {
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
      const response = await authService.login(form);
      saveSession(response.data.token, response.data.user);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card compact">
        <div className="auth-brand"><div className="brand-mark"><Bug size={20} /></div><strong>IssueFlow</strong></div>
        <h1>Welcome back</h1>
        {error && <div className="form-error">{error}</div>}
        <form onSubmit={submit} className="auth-form">
          <label>Email address<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></label>
          <label>Password<input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required /></label>
          <button className="primary-button" type="submit" disabled={saving}>{saving ? 'Signing in...' : 'Sign in'}</button>
        </form>
        <p className="auth-footer">No account? <Link to="/register">Register</Link></p>
        {token && account && (
          <p className="auth-footer">
            Signed in as {account.role === 'admin' ? 'administrator' : 'user'}.
            <Link
              to="/admin/login"
              onClick={logout}
            >
              {' '}Switch to admin login
            </Link>
          </p>
        )}
        {!token && (
          <p className="auth-footer">Admin access? <Link to="/admin/login">Sign in as admin</Link></p>
        )}
      </section>
    </main>
  );
}
