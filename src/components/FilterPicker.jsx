function FilterPicker({ selectedFilter, onSelect }) {
  const filters = [
    { id: 'none', label: 'None' },
    { id: 'vintage', label: 'Vintage' },
    { id: 'warm', label: 'Warm' },
    { id: 'faded', label: 'Faded' },
    { id: 'crisp', label: 'Crisp' },
    { id: 'mono', label: 'Mono' }
  ]

  return (
    <div className="picker-panel">
      {filters.map((f) => (
        <button
          key={f.id}
          className={`picker-option ${selectedFilter === f.id ? 'active' : ''}`}
          onClick={() => onSelect(f.id)}
        >
          {f.label}
        </button>
      ))}
    </div>
  )
}

export default FilterPicker
