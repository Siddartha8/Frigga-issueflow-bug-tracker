import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';

export default function Profile() {
  const { account } = useAuth();
  return (
    <div className="page">
      <Header title="Profile" subtitle="Your IssueFlow account" action={true} />
      <main className="content">
        <section className="panel form-panel profile-panel">
          <div className="profile-avatar">{account?.fullName?.slice(0, 1).toUpperCase() || 'U'}</div>
          <div><label>Full name</label><strong>{account?.fullName}</strong></div>
          <div><label>Username</label><strong>{account?.username || '-'}</strong></div>
          <div><label>Email</label><strong>{account?.email}</strong></div>
          <div><label>Role</label><strong>{account?.role}</strong></div>
        </section>
      </main>
    </div>
  );
}
