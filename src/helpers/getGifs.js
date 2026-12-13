function giphyMedia(value) {
  if (typeof value !== 'string') return null;
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && /^media\d*\.giphy\.com$/.test(url.hostname)) return url.href;
  } catch {
    return null;
  }
  return null;
}

export async function getGifs(category, signal) {
  const key = import.meta.env.VITE_GIPHY_API_KEY;
  if (!key) throw new Error('Falta configurar la clave pública de GIPHY para habilitar la búsqueda.');

  const url = new URL('https://api.giphy.com/v1/gifs/search');
  url.search = new URLSearchParams({ api_key: key, q: category, limit: '12', rating: 'pg-13', lang: 'es' });
  const response = await fetch(url, { signal, referrerPolicy: 'no-referrer' });
  if (!response.ok) throw new Error('GIPHY no está disponible. Intenta de nuevo en unos minutos.');
  const { data } = await response.json();
  if (!Array.isArray(data)) throw new Error('GIPHY devolvió una respuesta inesperada.');

  return data.flatMap((gif) => {
    const preview = giphyMedia(gif.images?.fixed_width_still?.url);
    const animation = giphyMedia(gif.images?.fixed_width?.url);
    if (!gif.id || !preview || !animation) return [];
    return [{ id: gif.id, title: gif.title, preview, url: animation }];
  });
}
