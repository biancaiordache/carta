import { useRef, useEffect } from 'react'

function PostcardFront({
  photoUrl,
  filter,
  location,
  showLocation,
  borderStyle,
  imagePosition,
  isViewMode,
  isEditingLocation,
  onPhotoClick,
  onLocationChange,
  onImagePositionChange
}) {
  const dragState = useRef(null)
  const imgRef = useRef(null)
  const justDraggedRef = useRef(false)
  const locationRef = useRef(null)

  // Focus location badge when editing starts
  useEffect(() => {
    if (isEditingLocation && locationRef.current) {
      // Set text content and focus
      locationRef.current.textContent = location
      locationRef.current.focus()
      // Select all text if there's any
      if (location) {
        const range = document.createRange()
        range.selectNodeContents(locationRef.current)
        const sel = window.getSelection()
        sel.removeAllRanges()
        sel.addRange(range)
      }
    }
  }, [isEditingLocation])

  const filterMap = {
    none: 'none',
    vintage: 'sepia(0.4) contrast(1.1) brightness(0.95) saturate(0.8)',
    warm: 'saturate(1.2) brightness(1.05) hue-rotate(-10deg)',
    faded: 'contrast(0.85) brightness(1.1) saturate(0.6)',
    crisp: 'contrast(1.15) brightness(1.02) saturate(1.1)',
    mono: 'grayscale(1) contrast(1.05)'
  }

  const borderMap = {
    mat: 'none',
    clean: '1px solid #c8bfb0',
    white: '3px solid #ffffff',
    classic: '6px solid #f5f0e8',
    none: 'none'
  }

  const borderStyle_ = borderMap[borderStyle] || borderMap.mat
  const hasClassicBorder = borderStyle === 'classic'
  const isMatStyle = borderStyle === 'mat'

  const handleMouseDown = (e) => {
    if (!photoUrl || isViewMode) return
    e.preventDefault()
    dragState.current = {
      startX: e.clientX,
      startY: e.clientY,
      startPosX: imagePosition.x,
      startPosY: imagePosition.y,
      moved: false
    }
    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
  }

  const handleMouseMove = (e) => {
    if (!dragState.current) return
    const dx = e.clientX - dragState.current.startX
    const dy = e.clientY - dragState.current.startY
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      dragState.current.moved = true
    }
    const newX = Math.max(0, Math.min(100, dragState.current.startPosX - dx * 0.08))
    const newY = Math.max(0, Math.min(100, dragState.current.startPosY - dy * 0.08))
    onImagePositionChange({ x: newX, y: newY })
  }

  const handleMouseUp = () => {
    if (dragState.current?.moved) {
      justDraggedRef.current = true
      setTimeout(() => { justDraggedRef.current = false }, 100)
    }
    document.removeEventListener('mousemove', handleMouseMove)
    document.removeEventListener('mouseup', handleMouseUp)
    dragState.current = null
  }

  const handleTouchStart = (e) => {
    if (!photoUrl || isViewMode) return
    const touch = e.touches[0]
    dragState.current = {
      startX: touch.clientX,
      startY: touch.clientY,
      startPosX: imagePosition.x,
      startPosY: imagePosition.y,
      moved: false
    }
    document.addEventListener('touchmove', handleTouchMove)
    document.addEventListener('touchend', handleTouchEnd)
  }

  const handleTouchMove = (e) => {
    if (!dragState.current) return
    const touch = e.touches[0]
    const dx = touch.clientX - dragState.current.startX
    const dy = touch.clientY - dragState.current.startY
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      dragState.current.moved = true
    }
    const newX = Math.max(0, Math.min(100, dragState.current.startPosX - dx * 0.08))
    const newY = Math.max(0, Math.min(100, dragState.current.startPosY - dy * 0.08))
    onImagePositionChange({ x: newX, y: newY })
  }

  const handleTouchEnd = () => {
    if (dragState.current?.moved) {
      justDraggedRef.current = true
      setTimeout(() => { justDraggedRef.current = false }, 100)
    }
    document.removeEventListener('touchmove', handleTouchMove)
    document.removeEventListener('touchend', handleTouchEnd)
    dragState.current = null
  }

  const handleImageClick = (e) => {
    if (justDraggedRef.current) {
      e.stopPropagation()
    }
  }

  return (
    <div
      className={`postcard-front-inner ${hasClassicBorder ? 'classic-border' : ''}`}
      style={{
        border: borderStyle_,
        cursor: photoUrl ? 'default' : 'copy',
        backgroundColor: '#ebe3c8'
      }}
      onClick={photoUrl ? undefined : onPhotoClick}
    >
      {photoUrl ? (
        <>
          {isMatStyle ? (
            <div className="mat-frame">
              <img
                ref={imgRef}
                src={photoUrl}
                alt="postcard front"
                onMouseDown={handleMouseDown}
                onTouchStart={handleTouchStart}
                onClick={handleImageClick}
                style={{
                  filter: filterMap[filter] || filterMap.none,
                  objectPosition: `${imagePosition.x}% ${imagePosition.y}%`
                }}
              />
            </div>
          ) : (
            <img
              ref={imgRef}
              src={photoUrl}
              alt="postcard front"
              onMouseDown={handleMouseDown}
              onTouchStart={handleTouchStart}
              onClick={handleImageClick}
              style={{
                filter: filterMap[filter] || filterMap.none,
                objectPosition: `${imagePosition.x}% ${imagePosition.y}%`
              }}
            />
          )}

          {showLocation && (
            <div
              ref={locationRef}
              className="location-badge"
              contentEditable={isEditingLocation && !isViewMode}
              suppressContentEditableWarning
              onInput={(e) => onLocationChange(e.currentTarget.textContent)}
              onBlur={() => {
                if (isEditingLocation && location === '') {
                  // If empty after editing, turn off editing mode
                  // This is handled by parent's onLocationChange
                }
              }}
            >
              {!isEditingLocation && location}
            </div>
          )}
        </>
      ) : (
        <div className="placeholder">
          <div className="placeholder-inner">
            <div className="placeholder-text">upload a photo</div>
          </div>
        </div>
      )}
    </div>
  )
}

export default PostcardFront
