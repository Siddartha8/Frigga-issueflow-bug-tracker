import { Bell, Search, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Header({ title, subtitle, action = true }) {
  return (
    <header className="topbar">
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      <div className="header-actions">
        <button className="icon-button" type="button" aria-label="Search"><Search size={18} /></button>
        <button className="icon-button notification" type="button" aria-label="Notifications">
          <Bell size={18} />
          <span />
        </button>
        {action && (
          <Link className="primary-button" to="/issues/new">
            <Plus size={17} /> New issue
          </Link>
        )}
      </div>
    </header>
  );
}
