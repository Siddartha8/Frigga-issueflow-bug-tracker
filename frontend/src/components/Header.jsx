import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Header({ title, subtitle, action = true }) {
  return (
    <header className="topbar">
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      <div className="header-actions">
        {action && (
          <Link className="primary-button" to="/issues/new">
            <Plus size={17} /> New issue
          </Link>
        )}
      </div>
    </header>
  );
}
