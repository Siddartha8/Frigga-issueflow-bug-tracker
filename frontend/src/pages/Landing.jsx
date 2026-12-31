import { Link } from 'react-router-dom';
import { Bug, ShieldCheck, UserRound } from 'lucide-react';

export default function Landing() {
  return (
    <main className="auth-page">
      <section className="landing-card">
        <div className="auth-brand"><div className="brand-mark"><Bug size={20} /></div><strong>IssueFlow</strong></div>
        <h1>Professional issue tracking for modern teams</h1>
        <p>Report bugs, track progress, and manage resolutions from one focused workspace.</p>
        <div className="landing-actions">
          <Link className="primary-button" to="/login"><UserRound size={17} /> User login</Link>
          <Link className="secondary-button" to="/admin/login"><ShieldCheck size={17} /> Admin login</Link>
        </div>
        <div className="landing-link">New user? <Link to="/register">Create an account</Link></div>
      </section>
    </main>
  );
}
