import { Compass, GraduationCap, Home, LayoutDashboard, LogOut, Sparkles } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const nav = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/explore', label: 'Explore', icon: Compass },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard }
];

export function AppShell() {
  const { user, logout } = useApp();

  return (
    <div className="app-shell">
      <aside className="desktop-sidebar surface-card">
        <div className="brand-lockup">
          <div className="brand-mark"><GraduationCap size={22} /></div>
          <span>Learnova</span>
        </div>
        <p className="sidebar-kicker">Learning, without the clutter.</p>
        <nav className="sidebar-nav">
          {nav.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-ai">
          <Sparkles size={20} />
          <strong>AI study planner</strong>
          <span>Demo widget</span>
        </div>
        {user && (
          <button className="text-button sidebar-logout" onClick={logout}><LogOut size={16} /> Sign out</button>
        )}
      </aside>

      <main className="main-content">
        <Outlet />
      </main>

      <nav className="mobile-nav">
        {nav.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}>
            <Icon size={19} /><span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
