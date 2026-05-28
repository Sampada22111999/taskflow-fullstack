import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const validate = (values) => {
  const errors = {};
  if (!values.name || values.name.length < 2) errors.name = 'Name must be at least 2 characters';
  if (!values.email) errors.email = 'Email is required';
  else if (!/\S+@\S+\.\S+/.test(values.email)) errors.email = 'Invalid email';
  if (!values.password || values.password.length < 6) errors.password = 'Password must be at least 6 characters';
  if (values.password !== values.confirmPassword) errors.confirmPassword = 'Passwords do not match';
  return errors;
};

export default function RegisterPage() {
  const { register, loading } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues(p => ({ ...p, [name]: value }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: '' }));
    setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    const result = await register({ name: values.name, email: values.email, password: values.password });
    if (result.success) navigate('/dashboard');
    else setServerError(result.message);
  };

  const fields = [
    { name: 'name', label: 'Full Name', type: 'text', placeholder: 'John Doe', autoComplete: 'name' },
    { name: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com', autoComplete: 'email' },
    { name: 'password', label: 'Password', type: 'password', placeholder: 'Min. 6 characters', autoComplete: 'new-password' },
    { name: 'confirmPassword', label: 'Confirm Password', type: 'password', placeholder: 'Repeat your password', autoComplete: 'new-password' },
  ];

  return (
    <div className="auth-layout">
      <div className="auth-brand-panel">
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', color: 'white' }}>
          <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🚀</div>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: '2.5rem', marginBottom: '12px' }}>Get Started</h1>
          <p style={{ opacity: 0.85, fontSize: '1.1rem', maxWidth: '280px', margin: '0 auto', lineHeight: 1.6 }}>
            Join thousands of people who use TaskFlow to stay productive and organized.
          </p>
          <div style={{ marginTop: '48px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {[
              { icon: '📋', label: 'Unlimited Tasks' },
              { icon: '🔒', label: 'Secure & Private' },
              { icon: '🌙', label: 'Dark Mode' },
              { icon: '📱', label: 'Mobile Ready' },
            ].map(f => (
              <div key={f.label} style={{ background: 'rgba(255,255,255,0.12)', borderRadius: '10px', padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '6px' }}>{f.icon}</div>
                <div style={{ fontSize: '0.8rem', opacity: 0.9 }}>{f.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="auth-form-panel">
        <div className="auth-form-wrapper">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
            <div>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: '1.75rem', marginBottom: '4px' }}>Create account</h2>
              <p className="text-secondary text-sm">Start organizing your tasks today</p>
            </div>
            <button className="btn-icon" onClick={toggleTheme}>{isDark ? '☀️' : '🌙'}</button>
          </div>

          {serverError && (
            <div style={{ background: 'var(--danger-light)', border: '1px solid var(--danger)', borderRadius: 'var(--radius-md)', padding: '12px 16px', marginBottom: '20px', color: 'var(--danger)', fontSize: '0.875rem' }}>
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {fields.map(field => (
              <div className="form-group" key={field.name}>
                <label className="form-label">{field.label}</label>
                <input
                  type={field.type}
                  name={field.name}
                  className={`form-input ${errors[field.name] ? 'error' : ''}`}
                  placeholder={field.placeholder}
                  value={values[field.name]}
                  onChange={handleChange}
                  autoComplete={field.autoComplete}
                />
                {errors[field.name] && <span className="form-error">{errors[field.name]}</span>}
              </div>
            ))}

            <button type="submit" className="btn btn-primary btn-lg btn-full" disabled={loading} style={{ marginTop: '8px' }}>
              {loading ? <span className="spin" style={{ display: 'inline-block', width: '16px', height: '16px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%' }} /> : null}
              {loading ? 'Creating account...' : 'Create account'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 600 }}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
