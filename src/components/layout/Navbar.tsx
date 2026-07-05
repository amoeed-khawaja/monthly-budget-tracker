import { NavLink } from 'react-router-dom';

function HomeIcon() {
  return (
    <svg className="navbar__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V9.5z" />
    </svg>
  );
}

function AddIcon() {
  return (
    <svg className="navbar__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function ReportsIcon() {
  return (
    <svg className="navbar__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M4 19V5M4 19h16M8 19V9M12 19V13M16 19V7" />
    </svg>
  );
}

function MoreIcon() {
  return (
    <svg className="navbar__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="5" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="12" cy="19" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Navbar() {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          `navbar__item${isActive ? ' navbar__item--active' : ''}`
        }
      >
        <HomeIcon />
        <span className="navbar__label">Home</span>
      </NavLink>

      <div className="navbar__item navbar__item--add">
        <NavLink
          to="/add"
          className={({ isActive }) =>
            `navbar__add-button${isActive ? ' navbar__add-button--active' : ''}`
          }
          aria-label="Add Record"
        >
          <AddIcon />
          <span className="navbar__label">Add</span>
        </NavLink>
      </div>

      <NavLink
        to="/reports"
        className={({ isActive }) =>
          `navbar__item${isActive ? ' navbar__item--active' : ''}`
        }
      >
        <ReportsIcon />
        <span className="navbar__label">Reports</span>
      </NavLink>

      <NavLink
        to="/more"
        className={({ isActive }) =>
          `navbar__item${isActive ? ' navbar__item--active' : ''}`
        }
      >
        <MoreIcon />
        <span className="navbar__label">More</span>
      </NavLink>
    </nav>
  );
}
