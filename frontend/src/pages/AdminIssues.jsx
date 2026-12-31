import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import Header from '../components/Header';
import { adminService } from '../services/issueService';

export default function AdminIssues() {
  const [issues, setIssues] = useState([]);
  const [filters, setFilters] = useState({ search: '', status: '', priority: '', category: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const load = async () => {
    setError('');
    try {
      const response = await adminService.getIssues(filters);
      setIssues(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load issues');
    }
  };

  useEffect(() => { load(); }, [filters.status, filters.priority, filters.category]);

  const statusChange = async (issue, status) => {
    setError('');
    try {
      await adminService.updateStatus(issue._id, { status });
      setSuccess(`Issue status updated to ${status}.`);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update issue status');
    }
  };

  return (
    <div className="page">
      <Header title="All issues" subtitle="Admin issue management" action={false} />
      <main className="content">
        {error && <div className="api-error"><div><strong>Request failed</strong><p>{error}</p></div><button onClick={load}>Retry</button></div>}
        {success && <div className="success-message">{success}<button onClick={() => setSuccess('')}>Dismiss</button></div>}
        <section className="panel issues-panel">
          <div className="issue-toolbar">
            <form className="search-box" onSubmit={(event) => { event.preventDefault(); load(); }}>
              <Search size={17} /><input value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })} placeholder="Search title or description..." />
            </form>
            <div className="filter-group">
              <select value={filters.priority} onChange={(e) => setFilters({ ...filters, priority: e.target.value })}><option value="">All priorities</option><option>Low</option><option>Medium</option><option>High</option><option>Critical</option></select>
              <select value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}><option value="">All statuses</option><option>Open</option><option>In Progress</option><option>Resolved</option><option>Closed</option></select>
              <input className="category-filter" value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })} placeholder="Category" />
            </div>
          </div>
          <div className="table-wrap"><table><thead><tr><th>Issue</th><th>Reporter</th><th>Priority</th><th>Status</th><th /></tr></thead><tbody>
            {issues.map((issue) => <tr key={issue._id}>
              <td><Link className="issue-name" to={`/admin/issues/${issue._id}`}><span className={`issue-dot ${issue.status.toLowerCase().replaceAll(' ', '-')}`} /><div><strong>{issue.title}</strong><span>#{issue._id.slice(-6)}</span></div></Link></td>
              <td>{issue.reporter?.fullName || 'Unknown'}</td>
              <td><span className={`badge priority-${issue.priority.toLowerCase()}`}>{issue.priority}</span></td>
              <td><select className={`status-select ${issue.status.toLowerCase().replaceAll(' ', '-')}`} value={issue.status} onChange={(e) => statusChange(issue, e.target.value)}><option>Open</option><option>In Progress</option><option>Resolved</option><option>Closed</option></select></td>
              <td><Link className="secondary-button" to={`/admin/issues/${issue._id}`}>View</Link></td>
            </tr>)}
          </tbody></table></div>
        </section>
      </main>
    </div>
  );
}
