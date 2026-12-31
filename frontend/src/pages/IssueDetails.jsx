import { useEffect, useState } from 'react';
import { ArrowLeft, Save } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import Header from '../components/Header';
import { adminService, issueService } from '../services/issueService';

export default function IssueDetails({ admin = false }) {
  const { id } = useParams();
  const [issue, setIssue] = useState(null);
  const [resolutionNote, setResolutionNote] = useState('');
  const [loadError, setLoadError] = useState('');
  const [saveError, setSaveError] = useState('');
  const [saveSuccess, setSaveSuccess] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (admin ? adminService.getIssue(id) : issueService.getById(id))
      .then((response) => { setIssue(response.data); setResolutionNote(response.data.resolutionNote || ''); })
      .catch((err) => setLoadError(err.response?.data?.message || 'Could not load issue'));
  }, [id, admin]);

  const saveResolution = async () => {
    setSaveError('');
    setSaveSuccess('');
    setSaving(true);
    try {
      const response = await adminService.updateIssue(id, {
        resolutionNote: resolutionNote.trim(),
      });
      setIssue(response.data);
      setResolutionNote(response.data.resolutionNote || '');
      setSaveSuccess('Resolution note saved.');
    } catch (err) {
      setSaveError(err.response?.data?.message || 'Could not save resolution note');
    } finally {
      setSaving(false);
    }
  };

  if (loadError) return <div className="page"><Header title="Issue details" action={false} /><main className="content"><div className="api-error"><div><strong>Could not load issue</strong><p>{loadError}</p></div></div></main></div>;
  if (!issue) return <div className="page"><Header title="Issue details" action={false} /><main className="content"><div className="loading">Loading issue...</div></main></div>;

  return (
    <div className="page">
      <Header title="Issue details" subtitle={`#${issue._id.slice(-6)}`} action={false} />
      <main className="content">
        <Link className="back-link" to={admin ? '/admin/issues' : '/issues'}><ArrowLeft size={16} /> Back</Link>
        <section className="panel form-panel issue-detail">
          <div className="detail-heading"><div><h2>{issue.title}</h2><p>{issue.reporter?.fullName || 'Unknown reporter'} · {issue.reporter?.email || ''}</p></div><span className={`badge status-badge ${issue.status.toLowerCase().replaceAll(' ', '-')}`}>{issue.status}</span></div>
          <div className="detail-grid"><div><label>Category</label><strong>{issue.category || 'General'}</strong></div><div><label>Priority</label><strong>{issue.priority}</strong></div><div><label>Created</label><strong>{new Date(issue.createdAt).toLocaleString()}</strong></div><div><label>Updated</label><strong>{new Date(issue.updatedAt).toLocaleString()}</strong></div></div>
          <div className="detail-section"><label>Description</label><p>{issue.description}</p></div>
          <div className="detail-section"><label>Steps to reproduce</label><p>{issue.stepsToReproduce || '-'}</p></div>
          <div className="detail-section"><label>Expected result</label><p>{issue.expectedResult || '-'}</p></div>
          <div className="detail-section"><label>Actual result</label><p>{issue.actualResult || '-'}</p></div>
          {admin && (
            <div className="detail-section">
              <label htmlFor="resolution-note">Resolution note</label>
              <textarea
                id="resolution-note"
                rows={5}
                value={resolutionNote}
                onChange={(event) => setResolutionNote(event.target.value)}
              />
              {saveError && <div className="api-error"><div><strong>Save failed</strong><p>{saveError}</p></div></div>}
              {saveSuccess && <div className="success-message" role="status">{saveSuccess}</div>}
              <button
                className="primary-button"
                type="button"
                onClick={saveResolution}
                disabled={saving}
              >
                <Save size={16} /> {saving ? 'Saving...' : 'Save resolution'}
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
