import { FILTERS } from '../taskFilters.js'

export default function FilterBar({ filter, counts, query, onFilterChange, onQueryChange }) {
  return (
    <div className="filter-bar">
      <div className="filters" role="group" aria-label="Show tasks">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={filter === item.id ? 'chip is-active' : 'chip'}
            aria-pressed={filter === item.id}
            onClick={() => onFilterChange(item.id)}
          >
            {item.label}
            <span className="chip-count">{counts[item.id]}</span>
          </button>
        ))}
      </div>

      <div className="search">
        <label className="sr-only" htmlFor="task-search">
          Search tasks
        </label>
        <input
          id="task-search"
          type="search"
          value={query}
          placeholder="Search tasks"
          autoComplete="off"
          onChange={(event) => onQueryChange(event.target.value)}
        />
      </div>
    </div>
  )
}
