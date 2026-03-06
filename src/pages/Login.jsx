import { useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const result = login(email, password);
    if (result.success) {
      const from = location.state?.from?.pathname || '/main';
      navigate(from, { replace: true });
    } else {
      setError(result.error || 'Login failed.');
    }
  };

  return (
    <>
      <h1
        style={{
          fontSize: 24,
          fontWeight: 700,
          color: 'var(--text-dark)',
          marginBottom: 8,
        }}
      >
        Signin to your PopX account
      </h1>
      <p
        style={{
          fontSize: 14,
          color: 'var(--text-muted)',
          marginBottom: 24,
          lineHeight: 1.5,
        }}
      >
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>

      <form onSubmit={handleSubmit}>
        {error && (
          <p
            style={{
              fontSize: 14,
              color: '#c00',
              marginBottom: 16,
              padding: 10,
              background: '#ffebee',
              borderRadius: 8,
            }}
          >
            {error}
          </p>
        )}
        <div className="input-group">
          <label htmlFor="login-email">Email Address</label>
          <input
            id="login-email"
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="input-group">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn--gray">
          Login
        </button>
      </form>
    </>
  );
}

export default Login;
