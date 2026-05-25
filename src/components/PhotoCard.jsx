import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PhotoCard = ({ photo, onDelete }) => {
  const { isAuthenticated, user } = useAuth();

  const imageUrl = `http://localhost:3000/uploads/photos/${photo.image}`;
  const isOwner = isAuthenticated && user && user.id === photo.user_id;

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="photo-card">
      <Link to={`/photos/${photo.id}`} className="photo-card-link">
        <div className="photo-card-image-wrapper">
          <img
            src={imageUrl}
            alt={photo.title || 'Foto'}
            className="photo-card-image"
            loading="lazy"
          />
          <div className="photo-card-overlay">
            <span className="photo-card-view">Ver detalle →</span>
          </div>
        </div>
      </Link>

      <div className="photo-card-body">
        <h3 className="photo-card-title">{photo.title || 'Sin título'}</h3>
        {photo.description && (
          <p className="photo-card-description">{photo.description}</p>
        )}
        <div className="photo-card-meta">
          <span className="photo-card-author">
            <span className="meta-icon">👤</span>
            {photo.author || 'Anónimo'}
          </span>
          <span className="photo-card-date">
            {formatDate(photo.created_at)}
          </span>
        </div>

        {isOwner && (
          <button
            className="btn btn-danger btn-sm"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(photo.id);
            }}
          >
            🗑️ Eliminar
          </button>
        )}
      </div>
    </div>
  );
};

export default PhotoCard;
