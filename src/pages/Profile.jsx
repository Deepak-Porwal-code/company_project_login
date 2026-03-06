import { useAuth } from '../context/AuthContext';

function Profile() {
  const { user } = useAuth();
  const displayName = user?.fullName || 'Marry Doe';
  const displayEmail = user?.email || 'Marry@Gmail.Com';
  const avatarSeed = encodeURIComponent(user?.email || 'Marry');

  return (
    <>
      <h1
        style={{
          fontSize: 22,
          fontWeight: 700,
          color: 'var(--text-dark)',
          marginBottom: 20,
        }}
      >
        Account Settings
      </h1>

      <div
        style={{
          display: 'flex',
          gap: 16,
          marginBottom: 16,
        }}
      >
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <img
            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${avatarSeed}`}
            alt="Profile"
            style={{
              width: 72,
              height: 72,
              borderRadius: '50%',
              objectFit: 'cover',
            }}
          />
          <span
            style={{
              position: 'absolute',
              bottom: 0,
              right: 0,
              width: 24,
              height: 24,
              borderRadius: '50%',
              background: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontSize: 12,
            }}
            aria-hidden
          >
            ⌂
          </span>
        </div>
        <div style={{ minWidth: 0 }}>
          <p
            style={{
              fontSize: 18,
              fontWeight: 600,
              color: 'var(--text-dark)',
              marginBottom: 4,
            }}
          >
            {displayName}
          </p>
          <p
            style={{
              fontSize: 14,
              color: 'var(--text-muted)',
            }}
          >
            {displayEmail}
          </p>
        </div>
      </div>

      <p
        style={{
          fontSize: 14,
          color: 'var(--text-muted)',
          lineHeight: 1.6,
          marginBottom: 20,
        }}
      >
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy
        Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed
        Diam
      </p>

      <div
        style={{
          borderTop: '2px dashed var(--border)',
          paddingTop: 20,
          minHeight: 80,
        }}
      />
    </>
  );
}

export default Profile;
