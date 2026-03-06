import { Link } from 'react-router-dom';

function Landing() {
  return (
    <>
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          paddingBottom: 32,
        }}
      >
        <h1
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: 'var(--text-dark)',
            marginBottom: 12,
            lineHeight: 1.3,
          }}
        >
          Welcome to PopX
        </h1>
        <p
          style={{
            fontSize: 15,
            color: 'var(--text-muted)',
            marginBottom: 28,
            lineHeight: 1.5,
          }}
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
        <Link to="/signup" className="btn btn--primary" style={{ marginBottom: 12 }}>
          Create account
        </Link>
        <Link to="/login" className="btn btn--secondary">
          Already Registered? Login
        </Link>
      </div>
    </>
  );
}

export default Landing;
