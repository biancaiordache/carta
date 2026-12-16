function ControlButton({ icon, onClick, title, isActive = false }) {
  return (
    <button
      className={`control-button ${isActive ? 'active' : ''}`}
      onClick={onClick}
      title={title}
      aria-label={title}
    >
      {icon}
    </button>
  )
}

export default ControlButton
