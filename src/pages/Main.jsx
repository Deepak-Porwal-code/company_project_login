import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Main() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/', { replace: true });
  };

  if (!user) return null;

  return (
    <>
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          paddingBottom: 24,
        }}
      >
        <h1
          style={{
            fontSize: 24,
            fontWeight: 700,
            color: 'var(--text-dark)',
            marginBottom: 8,
          }}
        >
          Welcome back
        </h1>
        <p
          style={{
            fontSize: 15,
            color: 'var(--text-muted)',
            marginBottom: 24,
            lineHeight: 1.5,
          }}
        >
          You are signed in as <strong>{user.email}</strong>.
        </p>

        <div
          style={{
            background: 'var(--footer-bg)',
            borderRadius: 12,
            padding: 16,
            marginBottom: 24,
          }}
        >
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 4 }}>
            Name
          </p>
          <p style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-dark)' }}>
            {user.fullName}
          </p>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 12, marginBottom: 4 }}>
            Email
          </p>
          <p style={{ fontSize: 16, fontWeight: 500, color: 'var(--text-dark)' }}>
            {user.email}
          </p>
          {user.companyName && (
            <>
              <p style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 12, marginBottom: 4 }}>
                Company
              </p>
              <p style={{ fontSize: 16, fontWeight: 500, color: 'var(--text-dark)' }}>
                {user.companyName}
              </p>
            </>
          )}
        </div>

        <Link to="/profile" className="btn btn--secondary" style={{ marginBottom: 12 }}>
          Account Settings
        </Link>
        <button
          type="button"
          className="btn btn--gray"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </>
  );
}
