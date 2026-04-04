import { useCallback } from 'react';

export default function SearchBar({ query, onChange }) {
  const handleChange = useCallback((e) => {
    onChange(e.target.value);
  }, [onChange]);

  const handleClear = useCallback(() => {
    onChange('');
  }, [onChange]);

  return (
    <div className="search-wrapper" role="search">
      <span className="search-icon" aria-hidden="true">🔍</span>
      <input
        id="search-tasks-input"
        type="search"
        className="search-input"
        placeholder="Search tasks..."
        value={query}
        onChange={handleChange}
        aria-label="Search tasks by title"
        autoComplete="off"
        spellCheck="false"
      />
      {query && (
        <button
          className="search-clear-btn"
          onClick={handleClear}
          aria-label="Clear search"
          title="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
}
