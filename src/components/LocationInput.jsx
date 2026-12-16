import { useRef, useEffect } from 'react'

function LocationInput({ location, onChange, onClose }) {
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  return (
    <div className="location-input-panel">
      <input
        ref={inputRef}
        type="text"
        value={location}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Location"
        onBlur={onClose}
      />
    </div>
  )
}

export default LocationInput
