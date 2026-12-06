import { useState } from 'react';

export function AddCategory({ onSearch }) {
  const [value, setValue] = useState('');

  function submit(event) {
    event.preventDefault();
    const search = value.trim();
    if (search.length >= 3) onSearch(search);
  }

  return (
    <form onSubmit={submit} role="search">
      <label htmlFor="gif-query">Buscar GIFs</label>
      <div className="search">
        <input id="gif-query" type="search" value={value} minLength={3} maxLength={80}
          required placeholder="Por ejemplo, un gato sorprendido"
          onChange={(event) => setValue(event.target.value)} />
        <button type="submit" disabled={value.trim().length < 3}>Buscar</button>
      </div>
    </form>
  );
}
