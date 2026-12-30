import { LayoutDashboard, Bug, Settings, LifeBuoy, ChevronLeft } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  const navItems = [
    { to: '/', label: 'Overview', icon: LayoutDashboard },
    { to: '/issues', label: 'Issues', icon: Bug },
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark"><Bug size={18} strokeWidth={2.5} /></div>
        <span>IssueFlow</span>
      </div>

      <nav className="nav-list" aria-label="Primary navigation">
        <p className="nav-label">Workspace</p>
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="nav-item" type="button"><LifeBuoy size={18} /><span>Help center</span></button>
        <button className="nav-item" type="button"><Settings size={18} /><span>Settings</span></button>
        <div className="profile">
          <div className="avatar">JD</div>
          <div className="profile-copy">
            <strong>Jordan Davis</strong>
            <span>Developer</span>
          </div>
          <ChevronLeft size={16} />
        </div>
      </div>
    </aside>
  );
}
