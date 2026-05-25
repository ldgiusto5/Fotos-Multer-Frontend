import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ onUploadClick }) => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">📸</span>
          <span className="brand-text">FotosMuler</span>
        </Link>

        <div className="navbar-actions">
          {isAuthenticated ? (
            <>
              <button className="btn btn-accent" onClick={onUploadClick}>
                <span className="btn-icon">+</span>
                Subir Foto
              </button>
              <div className="user-badge">
                <div className="user-avatar">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <span className="user-name">{user?.name}</span>
              </div>
              <button className="btn btn-ghost" onClick={handleLogout}>
                Salir
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost">
                Iniciar Sesión
              </Link>
              <Link to="/register" className="btn btn-accent">
                Registrarse
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
