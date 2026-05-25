import { useState, useRef } from 'react';
import { uploadPhoto } from '../api/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const UploadModal = ({ isOpen, onClose, onPhotoUploaded }) => {
  const { token } = useAuth();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = (selectedFile) => {
    if (selectedFile) {
      const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
      if (!allowedTypes.includes(selectedFile.type)) {
        toast.error('Solo se permiten imágenes JPEG, PNG o WebP');
        return;
      }
      if (selectedFile.size > 2 * 1024 * 1024) {
        toast.error('La imagen no puede superar 2MB');
        return;
      }
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const droppedFile = e.dataTransfer.files[0];
    handleFileChange(droppedFile);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      toast.error('Selecciona una imagen');
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('image', file);

      await uploadPhoto(formData, token);

      toast.success('¡Foto subida correctamente!');
      resetForm();
      onClose();
      onPhotoUploaded();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setUploading(false);
    }
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setFile(null);
    setPreview(null);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={handleClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Subir nueva foto</h2>
          <button className="modal-close" onClick={handleClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body">
          <div
            className={`dropzone ${dragOver ? 'dropzone-active' : ''} ${preview ? 'dropzone-has-file' : ''}`}
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
          >
            {preview ? (
              <img src={preview} alt="Preview" className="dropzone-preview" />
            ) : (
              <div className="dropzone-content">
                <span className="dropzone-icon">📁</span>
                <p>Arrastra una imagen aquí o haz clic para seleccionar</p>
                <span className="dropzone-hint">JPEG, PNG, WebP · Máx 2MB</span>
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => handleFileChange(e.target.files[0])}
              hidden
            />
          </div>

          <div className="form-group">
            <label htmlFor="upload-title">Título</label>
            <input
              id="upload-title"
              type="text"
              className="form-input"
              placeholder="Dale un título a tu foto..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="upload-description">Descripción</label>
            <textarea
              id="upload-description"
              className="form-input form-textarea"
              placeholder="Describe tu foto..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </div>

          <button
            type="submit"
            className="btn btn-accent btn-full"
            disabled={uploading || !file}
          >
            {uploading ? (
              <>
                <span className="spinner-sm"></span>
                Subiendo...
              </>
            ) : (
              '📤 Subir Foto'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UploadModal;
