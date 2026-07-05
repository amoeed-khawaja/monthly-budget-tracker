import { useEffect, useState, type FormEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { isLoggedIn, login } from '../services/auth';

export function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    setChecking(false);
  }, []);

  if (!checking && isLoggedIn()) {
    return <Navigate to="/" replace />;
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError('');

    if (login(username, password)) {
      navigate('/', { replace: true });
      return;
    }

    setError('Wrong username or password. Please try again.');
  }

  return (
    <div className="login-page">
      <div className="login-page__card card">
        <div className="login-page__brand">
          <div className="login-page__brand-icon" aria-hidden="true">
            🏠
          </div>
          <h1 className="login-page__brand-title">Daddy Budget</h1>
          <p className="login-page__brand-tagline">House budget made simple</p>
        </div>

        <form className="form" onSubmit={handleSubmit} noValidate>
          {error && (
            <p className="form__error" role="alert">
              {error}
            </p>
          )}

          <div className="form__group">
            <label className="form__label" htmlFor="login-username">
              Username
            </label>
            <input
              id="login-username"
              className="form__input"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />
          </div>

          <div className="form__group">
            <label className="form__label" htmlFor="login-password">
              Password
            </label>
            <input
              id="login-password"
              className="form__input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          <button type="submit" className="btn btn--primary btn--block">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
