import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bug } from 'lucide-react';
import { authService } from '../services/issueService';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const navigate = useNavigate();
  const { saveSession } = useAuth();
  const [form, setForm] = useState({ fullName: '', username: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSaving(true);
    try {
      const response = await authService.register(form);
      saveSession(response.data.token, response.data.user);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setSaving(false);
    }
  };

  const set = (field) => (event) => setForm({ ...form, [field]: event.target.value });

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-brand"><div className="brand-mark"><Bug size={20} /></div><strong>IssueFlow</strong></div>
        <h1>Create your account</h1>
        {error && <div className="form-error">{error}</div>}
        <form onSubmit={handleSubmit} className="auth-form">
          <label>Full name<input value={form.fullName} onChange={set('fullName')} required /></label>
          <label>Username<input value={form.username} onChange={set('username')} required /></label>
          <label>Email address<input type="email" value={form.email} onChange={set('email')} required /></label>
          <label>Password<input type="password" value={form.password} onChange={set('password')} required /></label>
          <label>Confirm password<input type="password" value={form.confirmPassword} onChange={set('confirmPassword')} required /></label>
          <button className="primary-button" type="submit" disabled={saving}>{saving ? 'Creating account...' : 'Create account'}</button>
        </form>
        <p className="auth-footer">Already have an account? <Link to="/login">Sign in</Link></p>
      </section>
    </main>
  );
}
