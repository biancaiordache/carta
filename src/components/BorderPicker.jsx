function BorderPicker({ selectedBorder, onSelect }) {
  const borders = [
    { id: 'mat', label: 'Mat' },
    { id: 'clean', label: 'Clean' },
    { id: 'white', label: 'White' },
    { id: 'classic', label: 'Classic' },
    { id: 'none', label: 'None' }
  ]

  return (
    <div className="picker-panel">
      {borders.map((b) => (
        <button
          key={b.id}
          className={`picker-option ${selectedBorder === b.id ? 'active' : ''}`}
          onClick={() => onSelect(b.id)}
        >
          {b.label}
        </button>
      ))}
    </div>
  )
}

export default BorderPicker
