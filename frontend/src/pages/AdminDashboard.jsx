import { useEffect, useState } from 'react';
import { AlertCircle, CircleDot, CheckCircle2, XCircle, Bug } from 'lucide-react';
import Header from '../components/Header';
import { adminService } from '../services/issueService';

export default function AdminDashboard() {
  const [stats, setStats] = useState({});
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await adminService.getDashboard();
      setStats(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load admin dashboard');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const cards = [
    ['Registered users', stats.users, UsersIcon],
    ['Total issues', stats.total, CircleDot],
    ['Open', stats.open, AlertCircle],
    ['In progress', stats.inProgress, Bug],
    ['Resolved', stats.resolved, CheckCircle2],
    ['Closed', stats.closed, XCircle],
    ['Critical', stats.critical, AlertCircle],
  ];

  return (
    <div className="page">
      <Header title="Admin overview" subtitle="Workspace and issue activity" action={false} />
      <main className="content">
        {error ? <div className="api-error"><div><strong>Dashboard unavailable</strong><p>{error}</p></div><button onClick={load}>Retry</button></div> :
          loading ? <div className="loading">Loading dashboard...</div> : (
            <>
              <section className="stat-grid admin-stat-grid">
                {cards.map(([label, value, Icon]) => (
                  <article className="stat-card" key={label}><div className="stat-icon violet"><Icon size={19} /></div><div><p>{label}</p><strong>{value || 0}</strong></div></article>
                ))}
              </section>
              <section className="panel recent-panel">
                <div className="panel-heading"><div><h2>Recent reported issues</h2><p>Latest activity</p></div></div>
                {stats.recent?.length ? <div className="recent-list">{stats.recent.map((issue) => (
                  <div className="recent-row" key={issue._id}>
                    <div className="issue-dot" />
                    <div className="recent-title"><strong>{issue.title}</strong><span>{issue.reporter?.fullName || 'Unknown reporter'}</span></div>
                    <span className={`badge priority-${issue.priority?.toLowerCase()}`}>{issue.priority}</span>
                    <span className={`badge status-badge ${issue.status?.toLowerCase().replaceAll(' ', '-')}`}>{issue.status}</span>
                  </div>
                ))}</div> : <div className="empty-state"><p>No issues reported yet</p></div>}
              </section>
            </>
          )}
      </main>
    </div>
  );
}

function UsersIcon({ size }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
}
