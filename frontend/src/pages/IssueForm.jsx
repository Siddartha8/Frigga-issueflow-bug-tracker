import { useEffect, useState } from 'react';
import { ArrowLeft, Save } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Header from '../components/Header';
import { issueService } from '../services/issueService';
import { useAuth } from '../context/AuthContext';

const blankIssue = {
  title: '',
  description: '',
  category: 'General',
  priority: 'Medium',
  status: 'Open',
  stepsToReproduce: '',
  expectedResult: '',
  actualResult: '',
};

export default function IssueForm() {
  const { account } = useAuth();
  const { id } = useParams();
  const navigate = useNavigate();
  const [issue, setIssue] = useState(blankIssue);
  const [loading, setLoading] = useState(Boolean(id));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    if (!id) return;
    issueService.getById(id)
      .then((response) => setIssue(response.data))
      .catch((err) => setError(err.response?.data?.message || 'Could not load issue'))
      .finally(() => setLoading(false));
  }, [id]);

  const submitIssue = async (event) => {
    event.preventDefault();
    setError('');
    const nextFieldErrors = {};
    if (!issue.title.trim()) nextFieldErrors.title = 'Enter a title that is not empty or whitespace.';
    if (!issue.description.trim()) nextFieldErrors.description = 'Enter a description.';
    setFieldErrors(nextFieldErrors);
    if (Object.keys(nextFieldErrors).length) {
      return;
    }
    setSaving(true);
    try {
      const payload = { ...issue, title: issue.title.trim() };
      if (id) await issueService.update(id, payload);
      else await issueService.create(payload);
      navigate('/issues', { state: { message: id ? 'Issue updated successfully.' : 'Issue created successfully.' } });
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save issue');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="page"><Header title="Edit issue" action={false} /><main className="content"><div className="loading">Loading issue...</div></main></div>;

  return (
    <div className="page">
      <Header title={id ? 'Edit issue' : 'Create issue'} subtitle={id ? 'Update issue details and status' : 'Add a new issue to the workspace'} action={false} />
      <main className="content">
        <Link className="back-link" to="/issues"><ArrowLeft size={16} /> Back to issues</Link>
        <section className="panel form-panel">
          {error && <div className="form-error">{error}</div>}
          <form onSubmit={submitIssue}>
            <div className="form-field">
              <label htmlFor="title">Title</label>
              <input id="title" aria-invalid={Boolean(fieldErrors.title)} aria-describedby={fieldErrors.title ? 'title-error' : undefined} value={issue.title} onChange={(e) => setIssue({ ...issue, title: e.target.value })} placeholder="e.g. Login button does not respond" required maxLength={120} />
              {fieldErrors.title && <span className="field-error" id="title-error">{fieldErrors.title}</span>}
            </div>
            <div className="form-field">
              <label htmlFor="description">Description</label>
              <textarea id="description" aria-invalid={Boolean(fieldErrors.description)} aria-describedby={fieldErrors.description ? 'description-error' : undefined} rows={7} value={issue.description} onChange={(e) => setIssue({ ...issue, description: e.target.value })} placeholder="Describe the issue, expected behavior, and steps to reproduce..." required />
              {fieldErrors.description && <span className="field-error" id="description-error">{fieldErrors.description}</span>}
            </div>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="category">Category</label>
                <input id="category" value={issue.category} onChange={(e) => setIssue({ ...issue, category: e.target.value })} placeholder="e.g. Authentication" />
              </div>
              <div className="form-field">
                <label htmlFor="priority">Priority</label>
                <select id="priority" value={issue.priority} onChange={(e) => setIssue({ ...issue, priority: e.target.value })}>
                  <option>Low</option><option>Medium</option><option>High</option><option>Critical</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="stepsToReproduce">Steps to reproduce</label>
                <textarea id="stepsToReproduce" rows={4} value={issue.stepsToReproduce} onChange={(e) => setIssue({ ...issue, stepsToReproduce: e.target.value })} placeholder="Describe the exact steps that reproduce the issue..." />
              </div>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="expectedResult">Expected result</label>
                  <textarea id="expectedResult" rows={4} value={issue.expectedResult} onChange={(e) => setIssue({ ...issue, expectedResult: e.target.value })} />
                </div>
                <div className="form-field">
                  <label htmlFor="actualResult">Actual result</label>
                  <textarea id="actualResult" rows={4} value={issue.actualResult} onChange={(e) => setIssue({ ...issue, actualResult: e.target.value })} />
                </div>
              </div>
              {account?.role === 'admin' && (
                <div className="form-field">
                  <label htmlFor="status">Status</label>
                  <select id="status" value={issue.status} onChange={(e) => setIssue({ ...issue, status: e.target.value })}>
                    <option>Open</option><option>In Progress</option><option>Resolved</option><option>Closed</option>
                  </select>
                </div>
              )}
            </div>
            <div className="form-actions">
              <Link className="secondary-button" to="/issues">Cancel</Link>
              <button className="primary-button" type="submit" disabled={saving}><Save size={16} /> {saving ? 'Saving...' : id ? 'Save changes' : 'Create issue'}</button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}
