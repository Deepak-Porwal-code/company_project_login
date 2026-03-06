import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    companyName: '',
    isAgency: 'yes',
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'radio' ? (checked ? value : prev[name]) : value,
    }));
  };

  const handleRadioChange = (value) => {
    setForm((prev) => ({ ...prev, isAgency: value }));
  };

  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const result = register({
      fullName: form.fullName,
      email: form.email,
      password: form.password,
      phone: form.phone,
      companyName: form.companyName,
      isAgency: form.isAgency,
    });
    if (result.success) {
      navigate('/main', { replace: true });
    } else {
      setError(result.error || 'Registration failed.');
    }
  };

  return (
    <>
      <h1
        style={{
          fontSize: 22,
          fontWeight: 700,
          color: 'var(--text-dark)',
          marginBottom: 20,
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '4px 6px',
        }}
      >
        Create{' '}
        <span style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
          your
          <span
            style={{
              marginLeft: 4,
              width: 20,
              height: 20,
              borderRadius: '50%',
              background: '#feca00',
              color: '#1a1a1a',
              fontSize: 12,
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            1
          </span>
        </span>{' '}
        PopX account
      </h1>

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
          <label htmlFor="fullName">
            Full Name <span className="required">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            placeholder="Marry Doe"
            value={form.fullName}
            onChange={handleChange}
          />
        </div>
        <div className="input-group">
          <label htmlFor="phone">
            Phone number <span className="required">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="Marry Doe"
            value={form.phone}
            onChange={handleChange}
          />
        </div>
        <div className="input-group">
          <label htmlFor="email">
            Email address <span className="required">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Marry Doe"
            value={form.email}
            onChange={handleChange}
          />
        </div>
        <div className="input-group">
          <label htmlFor="password">
            Password <span className="required">*</span>
          </label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="Marry Doe"
            value={form.password}
            onChange={handleChange}
          />
        </div>
        <div className="input-group">
          <label htmlFor="companyName">Company name</label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            placeholder="Marry Doe"
            value={form.companyName}
            onChange={handleChange}
          />
        </div>

        <div className="radio-group">
          <label>
            Are you an Agency? <span className="required">*</span>
          </label>
          <div className="radio-options">
            <label>
              <input
                type="radio"
                name="isAgency"
                value="yes"
                checked={form.isAgency === 'yes'}
                onChange={() => handleRadioChange('yes')}
              />
              Yes
            </label>
            <label>
              <input
                type="radio"
                name="isAgency"
                value="no"
                checked={form.isAgency === 'no'}
                onChange={() => handleRadioChange('no')}
              />
              No
            </label>
          </div>
        </div>

        <button type="submit" className="btn btn--primary">
          Create Account
        </button>
      </form>
    </>
  );
}
