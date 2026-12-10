import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Building2, CheckSquare, UserCog, LogOut } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import Avatar from '../common/Avatar';
import { APP_NAME, ROLE_LABELS } from '../../utils/constants';

export default function Sidebar({ open, onNavigate }) {
  const { user, logout, can } = useAuth();

  return (
    <aside className={`sidebar ${open ? 'open' : ''}`} aria-label="Main">
      <div className="brand">
        <span className="brand-mark">C</span>
        {APP_NAME}
      </div>

      <nav className="nav" onClick={onNavigate}>
        <NavLink to="/" end>
          <LayoutDashboard size={18} /> Dashboard
        </NavLink>
        <NavLink to="/clients">
          <Users size={18} /> Clients
        </NavLink>
        <NavLink to="/organizations">
          <Building2 size={18} /> Organizations
        </NavLink>
        <NavLink to="/tasks">
          <CheckSquare size={18} /> Tasks
        </NavLink>
        {can('users:manage') && (
          <>
            <div className="nav-label">Administration</div>
            <NavLink to="/settings/users">
              <UserCog size={18} /> Users
            </NavLink>
          </>
        )}
      </nav>

      <div className="sidebar-user">
        <Avatar name={user.name} size={34} />
        <div className="who">
          <b className="truncate">{user.name}</b>
          <span>{ROLE_LABELS[user.role]}</span>
        </div>
        <button className="icon-btn-dark" onClick={logout} aria-label="Log out" title="Log out">
          <LogOut size={18} />
        </button>
      </div>
    </aside>
  );
}
