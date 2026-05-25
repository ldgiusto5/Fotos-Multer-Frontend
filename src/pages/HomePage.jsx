import { useState, useEffect, useCallback } from 'react';
import { getPhotos, deletePhoto } from '../api/api';
import { useAuth } from '../context/AuthContext';
import PhotoGrid from '../components/PhotoGrid';
import UploadModal from '../components/UploadModal';
import Navbar from '../components/Navbar';
import toast from 'react-hot-toast';

const HomePage = () => {
  const { token } = useAuth();
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showUpload, setShowUpload] = useState(false);

  const fetchPhotos = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getPhotos();
      setPhotos(data);
    } catch (error) {
      toast.error('Error al cargar las fotos');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPhotos();
  }, [fetchPhotos]);

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de que quieres eliminar esta foto?')) {
      return;
    }

    try {
      await deletePhoto(id, token);
      toast.success('Foto eliminada correctamente');
      fetchPhotos();
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <>
      <Navbar onUploadClick={() => setShowUpload(true)} />

      <main className="main-content">
        <header className="hero">
          <div className="hero-content">
            <h1 className="hero-title">
              Galería de <span className="gradient-text">Fotografías</span>
            </h1>
            <p className="hero-subtitle">
              Descubre y comparte las mejores fotos de nuestra comunidad
            </p>
          </div>
          <div className="hero-glow"></div>
        </header>

        <section className="gallery-section">
          <PhotoGrid
            photos={photos}
            onDelete={handleDelete}
            loading={loading}
          />
        </section>
      </main>

      <UploadModal
        isOpen={showUpload}
        onClose={() => setShowUpload(false)}
        onPhotoUploaded={fetchPhotos}
      />
    </>
  );
};

export default HomePage;
