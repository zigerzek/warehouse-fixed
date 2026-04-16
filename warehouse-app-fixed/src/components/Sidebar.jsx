import { NavLink } from 'react-router-dom';

const links = [
  { label: 'Адміністрування', section: true },
  { to: '/admin', label: 'Інвентар', icon: '📦', end: true },
  { to: '/admin/create', label: 'Додати позицію', icon: '➕' },
  { label: 'Для користувачів', section: true },
  { to: '/gallery', label: 'Галерея', icon: '🖼️' },
  { to: '/favorites', label: 'Улюблені', icon: '❤️' },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">📦</div>
        <div>
          <span>WarehouseMS</span>
          <small>Складська система</small>
        </div>
      </div>
      <nav className="sidebar-nav">
        {links.map((l, i) =>
          l.section ? (
            <div key={i} className="sidebar-section-label">{l.label}</div>
          ) : (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
            >
              <span className="icon">{l.icon}</span>
              {l.label}
            </NavLink>
          )
        )}
      </nav>
    </aside>
  );
}
