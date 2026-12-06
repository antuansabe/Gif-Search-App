import { useState } from 'react';

export function GifGridItem({ title, preview, url }) {
  const [playing, setPlaying] = useState(false);
  const caption = title || 'GIF sin título';

  return (
    <li className="card">
      <img src={playing ? url : preview} alt={caption} loading="lazy" referrerPolicy="no-referrer" />
      <div className="card-caption">
        <span>{caption}</span>
        <button type="button" aria-label={`${playing ? 'Pausar' : 'Reproducir'} ${caption}`}
          onClick={() => setPlaying(!playing)}>
          {playing ? 'Pausar' : 'Reproducir'}
        </button>
      </div>
    </li>
  );
}
