import { LayoutDashboard, Bug, LogOut, UserRound, Users } from 'lucide-react';
import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { account, logout } = useAuth();
  const navigate = useNavigate();
  const isAdmin = account?.role === 'admin';
  const navItems = isAdmin
    ? [
        { to: '/admin', label: 'Overview', icon: LayoutDashboard },
        { to: '/admin/issues', label: 'All issues', icon: Bug },
        { to: '/admin/users', label: 'Users', icon: Users },
      ]
    : [
        { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
        { to: '/issues', label: 'My issues', icon: Bug },
        { to: '/profile', label: 'Profile', icon: UserRound },
      ];
  const handleLogout = () => {
    logout();
    navigate(isAdmin ? '/admin/login' : '/login', { replace: true });
  };

  return (
    <>
      <button
        className="mobile-menu-button"
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={mobileOpen}
        onClick={() => setMobileOpen(true)}
      >
        <span /><span /><span />
      </button>
      {mobileOpen && (
        <button
          className="mobile-menu-overlay"
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <aside className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}>
      <div className="brand">
        <div className="brand-mark"><Bug size={18} strokeWidth={2.5} /></div>
        <span>IssueFlow</span>
        <button
          className="mobile-close-button"
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setMobileOpen(false)}
        >
          ×
        </button>
      </div>

      <nav className="nav-list" aria-label="Primary navigation">
        <p className="nav-label">Workspace</p>
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="nav-item" type="button" onClick={handleLogout}>
          <LogOut size={18} /><span>Logout</span>
        </button>
      </div>

    </aside>
    </>
  );
}
