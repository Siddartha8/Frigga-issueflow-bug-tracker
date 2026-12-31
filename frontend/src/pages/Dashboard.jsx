import { useEffect, useState } from 'react';
import { AlertCircle, CircleDot, CheckCircle2, XCircle, ArrowUpRight, Bug } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import { issueService } from '../services/issueService';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { account } = useAuth();
  const [stats, setStats] = useState({ total: 0, open: 0, inProgress: 0, resolved: 0, closed: 0, low: 0, medium: 0, high: 0, critical: 0 });
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = () => {
    setLoading(true);
    setError('');
    Promise.all([issueService.getStats(), issueService.getAll()])
      .then(([statsResponse, issuesResponse]) => {
        setStats(statsResponse.data);
        setIssues(issuesResponse.data.slice(0, 5));
      })
      .catch((err) => {
        setError(err.response?.data?.message || 'Could not load dashboard data.');
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const cards = [
    { label: 'Total issues', value: stats.total, icon: CircleDot, tone: 'blue' },
    { label: 'Open', value: stats.open, icon: AlertCircle, tone: 'violet' },
    { label: 'In progress', value: stats.inProgress, icon: Bug, tone: 'amber' },
    { label: 'Resolved', value: stats.resolved, icon: CheckCircle2, tone: 'green' },
    { label: 'Closed', value: stats.closed, icon: XCircle, tone: 'gray' },
  ];
  const priorities = [
    { label: 'Low', value: stats.low, tone: 'low' },
    { label: 'Medium', value: stats.medium, tone: 'medium' },
    { label: 'High', value: stats.high, tone: 'high' },
    { label: 'Critical', value: stats.critical, tone: 'critical' },
  ];

  const statusCounts = [
    { label: 'Open', value: stats.open, tone: 'violet' },
    { label: 'In progress', value: stats.inProgress, tone: 'amber' },
    { label: 'Resolved', value: stats.resolved, tone: 'green' },
    { label: 'Closed', value: stats.closed, tone: 'gray' },
  ];
  const maxStatus = Math.max(...statusCounts.map((item) => item.value), 1);

  return (
    <div className="page">
      <Header title={`Welcome, ${account?.fullName || 'User'}`} subtitle="Monitor your submitted issue activity" />
      <main className="content">
        {error ? (
          <div className="api-error">
            <div><strong>Dashboard unavailable</strong><p>{error}</p></div>
            <button type="button" onClick={loadDashboard}>Retry</button>
          </div>
        ) : loading ? <div className="loading">Loading dashboard...</div> : (
          <>
            <section className="stat-grid">
              {cards.map(({ label, value, icon: Icon, tone }) => (
                <article className="stat-card" key={label}>
                  <div className={`stat-icon ${tone}`}><Icon size={19} /></div>
                  <div>
                    <p>{label}</p>
                    <strong>{value}</strong>
                  </div>
                </article>
              ))}
            </section>

            <section className="dashboard-grid">
              <article className="panel">
                <div className="panel-heading">
                  <div><h2>Issues by status</h2><p>Current distribution</p></div>
                  <Link to="/issues">View all <ArrowUpRight size={15} /></Link>
                </div>
                <div className="bar-chart">
                  {statusCounts.map((item) => (
                    <div className="bar-row" key={item.label}>
                      <span>{item.label}</span>
                      <div className="bar-track">
                        <div className={`bar-fill ${item.tone}`} style={{ width: `${(item.value / maxStatus) * 100}%` }} />
                      </div>
                      <strong>{item.value}</strong>
                    </div>
                  ))}
                </div>
              </article>

              <article className="panel priority-panel">
                <div className="panel-heading">
                  <div><h2>Priority overview</h2><p>Attention required</p></div>
                </div>
                <div className="priority-summary-list">
                  {priorities.map((item) => (
                    <div className="priority-summary-row" key={item.label}>
                      <span className={`priority-key ${item.tone}`} />
                      <span>{item.label}</span>
                      <strong>{item.value}</strong>
                    </div>
                  ))}
                </div>
              </article>
            </section>

            <section className="panel recent-panel">
              <div className="panel-heading">
                <div><h2>Recent issues</h2><p>Latest reported work</p></div>
                <Link to="/issues">View all <ArrowUpRight size={15} /></Link>
              </div>
              {issues.length === 0 ? (
                <div className="empty-state"><Bug size={28} /><p>No issues reported yet</p><Link to="/issues/new">Create the first issue</Link></div>
              ) : (
                <div className="recent-list">
                  {issues.map((issue) => (
                    <Link to={`/issues/${issue._id}/edit`} className="recent-row" key={issue._id}>
                      <div className={`issue-dot ${issue.status.toLowerCase().replaceAll(' ', '-')}`} />
                      <div className="recent-title"><strong>{issue.title}</strong><span>#{issue._id.slice(-6)}</span></div>
                      <span className={`badge priority-${issue.priority.toLowerCase()}`}>{issue.priority}</span>
                      <span className={`badge status-badge ${issue.status.toLowerCase().replaceAll(' ', '-')}`}>{issue.status}</span>
                    </Link>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  );
}
