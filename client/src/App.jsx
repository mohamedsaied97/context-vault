import { useState } from 'react';
import AuthForm from './components/AuthForm';
import Vault from './components/Vault';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  if (!token) {
    return <AuthForm onLogin={(newToken) => setToken(newToken)} />;
  }

  return <Vault token={token} onLogout={handleLogout} />;
}