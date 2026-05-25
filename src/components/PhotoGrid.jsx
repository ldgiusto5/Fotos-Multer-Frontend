import PhotoCard from './PhotoCard';

const PhotoGrid = ({ photos, onDelete, loading }) => {
  if (loading) {
    return (
      <div className="gallery-loading">
        <div className="spinner"></div>
        <p>Cargando galería...</p>
      </div>
    );
  }

  if (!photos || photos.length === 0) {
    return (
      <div className="gallery-empty">
        <div className="empty-icon">🖼️</div>
        <h3>No hay fotos aún</h3>
        <p>¡Sé el primero en subir una foto!</p>
      </div>
    );
  }

  return (
    <div className="photo-grid">
      {photos.map((photo) => (
        <PhotoCard key={photo.id} photo={photo} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default PhotoGrid;
