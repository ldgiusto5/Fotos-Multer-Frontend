const API_BASE = 'http://localhost:3000/api';

// ─── Auth ────────────────────────────────────────────────────────────────────

export const registerUser = async (name, email, password) => {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || 'Error al registrar usuario');
  }

  return data;
};

export const loginUser = async (email, password) => {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || 'Error al iniciar sesión');
  }

  return data;
};

// ─── Photos ──────────────────────────────────────────────────────────────────

export const getPhotos = async () => {
  const res = await fetch(`${API_BASE}/photos`);
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || 'Error al obtener fotos');
  }

  return data.data;
};

export const getPhotoById = async (id) => {
  const res = await fetch(`${API_BASE}/photos/${id}`);
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || 'Error al obtener la foto');
  }

  return data;
};

export const uploadPhoto = async (formData, token) => {
  const res = await fetch(`${API_BASE}/photos`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || 'Error al subir la foto');
  }

  return data;
};

export const deletePhoto = async (id, token) => {
  const res = await fetch(`${API_BASE}/photos/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || 'Error al eliminar la foto');
  }

  return data;
};
