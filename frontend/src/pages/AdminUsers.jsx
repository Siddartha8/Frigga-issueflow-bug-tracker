import { useEffect, useState } from 'react';
import Header from '../components/Header';
import { adminService } from '../services/issueService';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');

  const load = async () => {
    setError('');
    try {
      const response = await adminService.getUsers();
      setUsers(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load users');
    }
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="page">
      <Header title="Users" subtitle="Registered IssueFlow accounts" action={false} />
      <main className="content">
        {error && <div className="api-error"><div><strong>Could not load users</strong><p>{error}</p></div><button onClick={load}>Retry</button></div>}
        <section className="panel issues-panel">
          <div className="table-wrap"><table><thead><tr><th>Full name</th><th>Username</th><th>Email</th><th>Role</th><th>Joined</th></tr></thead><tbody>
            {users.map((user) => <tr key={user._id}>
              <td><strong>{user.fullName}</strong></td>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td><span className="badge priority-medium">{user.role}</span></td>
              <td>{new Date(user.createdAt).toLocaleDateString()}</td>
            </tr>)}
          </tbody></table></div>
        </section>
      </main>
    </div>
  );
}
