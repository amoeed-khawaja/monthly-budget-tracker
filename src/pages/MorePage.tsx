import { useNavigate } from 'react-router-dom';
import { logout, getCurrentUser } from '../services/auth';

export function MorePage() {
  const navigate = useNavigate();
  const session = getCurrentUser();

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <div className="page">
      <h1 className="page__title">More</h1>
      <p className="page__subtitle">
        {session ? `Signed in as ${session.username}` : 'Settings & help'}
      </p>

      <ul className="more-page__list">
        <li>
          <button type="button" className="more-page__item" style={{ width: '100%', border: 'none' }}>
            <span className="more-page__item-icon" aria-hidden="true">
              ❓
            </span>
            <span>
              <strong>Help</strong>
              <br />
              <span className="form__hint">Tap Add to record expenses or money received</span>
            </span>
          </button>
        </li>
        <li>
          <button type="button" className="more-page__item" style={{ width: '100%', border: 'none' }}>
            <span className="more-page__item-icon" aria-hidden="true">
              📱
            </span>
            <span>
              <strong>About</strong>
              <br />
              <span className="form__hint">Daddy Budget — simple house budget tracker</span>
            </span>
          </button>
        </li>
        <li>
          <button
            type="button"
            className="more-page__item btn--danger"
            style={{ width: '100%' }}
            onClick={handleLogout}
          >
            <span className="more-page__item-icon" aria-hidden="true">
              🚪
            </span>
            <span>Log Out</span>
          </button>
        </li>
      </ul>
    </div>
  );
}
