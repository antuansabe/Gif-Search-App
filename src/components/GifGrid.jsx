import { GifGridItem } from './GifGridItem';
import { useFetchGifs } from '../hooks/useFetchGifs';

export function GifGrid({ category }) {
  const { data, loading, error } = useFetchGifs(category);

  return (
    <section className="results" aria-labelledby="results-title" aria-busy={loading}>
      <div className="results-heading">
        <h2 id="results-title">{category}</h2>
        {!loading && !error && <span>{data.length} GIFs</span>}
      </div>
      {loading && <p role="status">Buscando GIFs…</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && data.length === 0 && (
        <p role="status">No encontramos GIFs. Prueba otra búsqueda.</p>
      )}
      {data.length > 0 && (
        <ul className="card-grid">
          {data.map((gif) => <GifGridItem key={gif.id} {...gif} />)}
        </ul>
      )}
    </section>
  );
}
