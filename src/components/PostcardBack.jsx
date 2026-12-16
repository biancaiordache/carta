import { useRef, useEffect } from 'react'
import circularStamp from '../circular-stamp.png'

function PostcardBack({
  borderStyle,
  message,
  addressLines,
  onMessageChange,
  onAddressChange,
  isViewMode,
  selectedStamp,
  onStampClick
}) {
  const messageRef = useRef(null)
  const addressRefs = useRef([])

  // Initialize message on first mount
  useEffect(() => {
    if (messageRef.current && !messageRef.current.textContent) {
      messageRef.current.textContent = message
    }
  }, [])

  // Initialize address lines on first mount
  useEffect(() => {
    addressRefs.current.forEach((ref, i) => {
      if (ref && !ref.textContent) {
        ref.textContent = addressLines[i] || ''
      }
    })
  }, [])
  const borderMap = {
    mat: 'none',
    clean: '1px solid #c8bfb0',
    white: '3px solid #ffffff',
    classic: '6px solid #f5f0e8',
    none: 'none'
  }

  const borderStyle_ = borderMap[borderStyle] || borderMap.mat
  const hasClassicBorder = borderStyle === 'classic'

  return (
    <div
      className={`postcard-back-inner ${hasClassicBorder ? 'classic-border' : ''}`}
      style={{
        border: borderStyle_,
        backgroundColor: '#ebe3c8'
      }}
    >
      {/* Dividing line */}
      <div className="postcard-divider" />

      {/* Left half - Message */}
      <div className="message-area">
        <div
          ref={messageRef}
          className="message-content"
          contentEditable={!isViewMode}
          suppressContentEditableWarning
          data-placeholder="your message..."
          onInput={(e) => onMessageChange(e.currentTarget.textContent)}
        />
      </div>

      {/* Right half - Address & Stamp */}
      <div className="address-area">
        {/* Stamp area */}
        <div className="back-stamp-area" onClick={onStampClick}>
          {selectedStamp ? (
            <img src={selectedStamp.data || selectedStamp.url} alt="Stamp" className="stamp-image" />
          ) : (
            <div className="stamp-placeholder">
              <span>Click to choose stamp</span>
            </div>
          )}
        </div>

        {/* Circular postmark */}
        <img src={circularStamp} alt="" className="circular-postmark" />

        {/* Address lines */}
        <div className="back-address-lines">
          {addressLines.map((line, i) => (
            <div
              key={i}
              ref={(el) => {
                if (el) addressRefs.current[i] = el
              }}
              className="back-address-line"
              contentEditable={!isViewMode}
              suppressContentEditableWarning
              data-placeholder=""
              onInput={(e) => onAddressChange(i, e.currentTarget.textContent)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default PostcardBack
