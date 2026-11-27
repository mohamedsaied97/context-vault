import { useState } from 'react';
const API_URL = import.meta.env.VITE_API_URL || 'https://context-vault-sand.vercel.app';

export default function AuthForm({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const endpoint = isRegister ? '/api/auth/register' : '/api/auth/login';
    const body = isRegister ? { username, email, password } : { email, password };

    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Something went wrong. Please try again.');
        return;
      }

      localStorage.setItem('token', data.token);
      onLogin(data.token);
    } catch (err) {
      setError('Cannot connect to the server. Make sure the backend is running.');
    }
  };

  return (
    <div className="auth-container">
      <h1 className="logo" style={{ textAlign: 'center', marginBottom: '12px' }}>
        ContextVault
      </h1>
      <h2 className="auth-title">
        {isRegister ? 'Create your account' : 'Welcome back'}
      </h2>
      <p className="auth-subtitle">
        {isRegister
          ? 'Start saving and mastering sentences in context.'
          : 'Sign in to access your personal sentence vault.'}
      </p>

      {error && <div className="error-msg">{error}</div>}

      <form onSubmit={handleSubmit} className="form-stack">
        {isRegister && (
          <input
            className="input"
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        )}

        <input
          className="input"
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          className="input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="btn-primary">
          {isRegister ? 'Sign Up' : 'Sign In'}
        </button>
      </form>

      <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#64748b' }}>
        {isRegister ? 'Already have an account? ' : "Don't have an account? "}
        <button
          onClick={() => {
            setIsRegister(!isRegister);
            setError('');
          }}
          style={{
            background: 'none',
            border: 'none',
            color: '#2563eb',
            fontWeight: '600',
            cursor: 'pointer',
          }}
        >
          {isRegister ? 'Sign In' : 'Create one'}
        </button>
      </p>
    </div>
  );
}