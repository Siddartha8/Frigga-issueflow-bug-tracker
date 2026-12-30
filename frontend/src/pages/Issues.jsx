import { useEffect, useState } from 'react';
import { Search, SlidersHorizontal, MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import Header from '../components/Header';
import { issueService } from '../services/issueService';

export default function Issues() {
  const location = useLocation();
  const [issues, setIssues] = useState([]);
  const [search, setSearch] = useState('');
  const [priority, setPriority] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [menuId, setMenuId] = useState(null);
  const [error, setError] = useState('');
  const [statusError, setStatusError] = useState('');
  const [successMessage, setSuccessMessage] = useState(location.state?.message || '');

  useEffect(() => {
    if (!location.state?.message) return;
    setSuccessMessage(location.state.message);
  }, [location.state]);

  const loadIssues = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await issueService.getAll({ search, priority, status });
      setIssues(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load issues.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadIssues(); }, [priority, status]);

  const handleSearch = (event) => {
    event.preventDefault();
    loadIssues();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this issue? This cannot be undone.')) return;
    try {
      await issueService.delete(id);
      setMenuId(null);
      setError('');
      setSuccessMessage('Issue deleted successfully.');
      loadIssues();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not delete the issue.');
    }
  };

  const handleStatusChange = async (id, nextStatus) => {
    const previousStatus = issues.find((issue) => issue._id === id)?.status;
    setStatusError('');
    setIssues((current) =>
      current.map((issue) => issue._id === id ? { ...issue, status: nextStatus } : issue)
    );
    try {
      await issueService.update(id, { status: nextStatus });
      setError('');
      setSuccessMessage(`Issue status updated to ${nextStatus}.`);
    } catch (err) {
      setIssues((current) =>
        current.map((issue) =>
          issue._id === id ? { ...issue, status: previousStatus } : issue
        )
      );
      setStatusError(err.response?.data?.message || 'Could not update the issue status.');
    }
  };

  return (
    <div className="page">
      <Header title="Issues" subtitle={`${issues.length} issue${issues.length === 1 ? '' : 's'} in this view`} />
      <main className="content">
        <section className="panel issues-panel">
          {error && (
            <div className="api-error in-panel">
              <div><strong>Could not complete the request</strong><p>{error}</p></div>
              <button type="button" onClick={loadIssues}>Retry</button>
            </div>
          )}
          {statusError && (
            <div className="status-error" role="alert">
              {statusError}
              <button type="button" onClick={() => setStatusError('')}>Dismiss</button>
            </div>
          )}
          {successMessage && (
            <div className="success-message" role="status">
              {successMessage}
              <button type="button" onClick={() => setSuccessMessage('')}>Dismiss</button>
            </div>
          )}
          <div className="issue-toolbar">
            <form className="search-box" onSubmit={handleSearch}>
              <Search size={17} />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search title or description..." />
            </form>
            <div className="filter-group">
              <SlidersHorizontal size={16} />
              <select value={priority} onChange={(e) => setPriority(e.target.value)} aria-label="Filter by priority">
                <option value="">All priorities</option>
                <option>Low</option><option>Medium</option><option>High</option><option>Critical</option>
              </select>
              <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status">
                <option value="">All statuses</option>
                <option>Open</option><option>In Progress</option><option>Resolved</option><option>Closed</option>
              </select>
            </div>
          </div>

          {loading ? <div className="loading">Loading issues...</div> : (
            issues.length === 0 ? (
              <div className="empty-state table-empty"><BugIcon /><p>No issues found</p><Link to="/issues/new">Create an issue</Link></div>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Issue</th><th>Priority</th><th>Status</th><th>Created</th><th /></tr></thead>
                  <tbody>
                    {issues.map((issue) => (
                      <tr key={issue._id}>
                        <td>
                          <div className="issue-name">
                            <span className={`issue-dot ${issue.status.toLowerCase().replaceAll(' ', '-')}`} />
                            <div><strong>{issue.title}</strong><span>#{issue._id.slice(-6)}</span></div>
                          </div>
                        </td>
                        <td><span className={`badge priority-${issue.priority.toLowerCase()}`}>{issue.priority}</span></td>
                        <td>
                          <select
                            className={`status-select ${issue.status.toLowerCase().replaceAll(' ', '-')}`}
                            value={issue.status}
                            onChange={(e) => handleStatusChange(issue._id, e.target.value)}
                          >
                            <option>Open</option><option>In Progress</option><option>Resolved</option><option>Closed</option>
                          </select>
                        </td>
                        <td className="date-cell">{new Date(issue.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                        <td className="action-cell">
                          <button className="row-menu-button" type="button" onClick={() => setMenuId(menuId === issue._id ? null : issue._id)}><MoreHorizontal size={18} /></button>
                          {menuId === issue._id && (
                            <div className="row-menu">
                              <Link to={`/issues/${issue._id}/edit`}><Pencil size={14} /> Edit</Link>
                              <button type="button" onClick={() => handleDelete(issue._id)}><Trash2 size={14} /> Delete</button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          )}
        </section>
      </main>
    </div>
  );
}

function BugIcon() {
  return <span className="empty-icon">!</span>;
}
