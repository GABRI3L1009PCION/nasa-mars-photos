// src/api.js
// Funciones para consumir la API de NASA (Mars Rover Photos)

const API_BASE = 'https://api.nasa.gov/mars-photos/api/v1';
const DEFAULT_DATE = '2015-06-03'; // fecha del enunciado
const API_KEY = process.env.EXPO_PUBLIC_NASA_KEY || 'DEMO_KEY';

// Algunas imágenes vienen con http; lo convertimos a https para que carguen en Expo/iOS
const toHttps = (url) => url?.replace(/^http:\/\//, 'https://');

/**
 * Obtiene fotos del rover Curiosity para una fecha dada.
 * Soporta paginación por `page` y cancelación por AbortController (signal).
 */
export async function fetchCuriosityPhotos({ page = 1, earthDate = DEFAULT_DATE, signal } = {}) {
    const url =
        `${API_BASE}/rovers/curiosity/photos?earth_date=${earthDate}&page=${page}&api_key=${API_KEY}`;

    const res = await fetch(url, { signal });
    if (!res.ok) {
        let text = '';
        try { text = await res.text(); } catch { }
        throw new Error(`HTTP ${res.status}${text ? ` — ${text}` : ''}`);
    }

    const json = await res.json();
    const photos = Array.isArray(json?.photos) ? json.photos : [];
    // normaliza img_src a https
    return photos.map(p => ({ ...p, img_src: toHttps(p.img_src) }));
}
