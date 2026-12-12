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
      {error && <div role="status">
        <p>{import.meta.env.VITE_GIPHY_API_KEY ? error : 'La búsqueda integrada está en pausa. Puedes ver los resultados en GIPHY.'}</p>
        <a href={`https://giphy.com/search/${encodeURIComponent(category.replaceAll('/', ' ').trim().replace(/\s+/g, '-'))}`}
          target="_blank" rel="noopener noreferrer" style={{color:'inherit',textDecoration:'underline'}}>
          Buscar «{category}» en GIPHY (nueva pestaña)
        </a>
      </div>}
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
