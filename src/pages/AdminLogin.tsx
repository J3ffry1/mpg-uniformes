import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CONFIG } from '../config';

const AdminLogin = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === CONFIG.ADMIN_PASSWORD) {
      localStorage.setItem('mpg_admin_auth', 'true');
      navigate('/admin/dashboard');
    } else {
      setError('Contraseña incorrecta');
    }
  };

  return (
    <div className="admin-login">
      <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: 'var(--primary)' }}>
        Acceso Administrador
      </h2>
      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label htmlFor="password">Contraseña</label>
          <input
            type="password"
            id="password"
            className="form-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Ingrese la contraseña"
            required
          />
          {error && <p className="error-text">{error}</p>}
        </div>
        <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>
          Ingresar
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;
