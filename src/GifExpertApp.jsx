import { useState } from 'react';
import { AddCategory } from './components/AddCategory';
import { GifGrid } from './components/GifGrid';

export default function GifExpertApp() {
  const [category, setCategory] = useState('One Punch Man');

  return (
    <main className="app">
      <header className="hero">
        <h1>Encuentra tu <em>GIF.</em></h1>
        <p>Busca una reacción, un personaje o una escena.</p>
        <AddCategory onSearch={setCategory} />
        <div className="suggestions">
          {['One Punch Man', 'Sorpresa', 'Celebración'].map((suggestion) => (
            <button key={suggestion} type="button" onClick={() => setCategory(suggestion)}>
              {suggestion}
            </button>
          ))}
        </div>
      </header>

      <GifGrid key={category} category={category} />
      <footer>Resultados de <a href="https://giphy.com/">GIPHY</a></footer>
    </main>
  );
}
