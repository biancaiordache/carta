import PostcardFront from './PostcardFront'
import PostcardBack from './PostcardBack'
import ControlButton from './ControlButton'
import FilterPicker from './FilterPicker'
import BorderPicker from './BorderPicker'
import {
  Wand2,
  ArrowDownToLine,
  RectangleHorizontal,
  Navigation,
  Share2
} from 'lucide-react'

function Postcard({
  photoUrl,
  isFlipped,
  filter,
  borderStyle,
  location,
  showLocation,
  activePanel,
  message,
  addressLines,
  imagePosition,
  frontRef,
  backRef,
  isViewMode,
  isEditingLocation,
  selectedStamp,
  customStamps,
  onPhotoClick,
  onFlip,
  onFilterSelect,
  onBorderSelect,
  onLocationToggle,
  onLocationChange,
  onDownload,
  onShare,
  onStampClick,
  onPanelToggle,
  onMessageChange,
  onAddressChange,
  onImagePositionChange
}) {
  const handleWrapperClick = (e) => {
    if (!photoUrl) return

    // Don't flip if clicking on contenteditable or stamp area
    const target = e.target
    if (
      target.contentEditable === 'true' ||
      target.closest('[contenteditable="true"]') ||
      target.closest('.back-stamp-area') ||
      target.closest('.message-content') ||
      target.closest('.back-address-line')
    ) {
      return
    }

    onFlip()
  }

  return (
    <div className="postcard-container">
      {/* 3D Flip Container */}
      <div
        className={`postcard-wrapper ${isFlipped ? 'flipped' : ''}`}
        onClick={handleWrapperClick}
        style={{ cursor: photoUrl ? 'pointer' : 'default' }}
      >
        {/* Front */}
        <div className="postcard-face front" ref={frontRef}>
          <PostcardFront
            photoUrl={photoUrl}
            filter={filter}
            location={location}
            showLocation={showLocation}
            borderStyle={borderStyle}
            imagePosition={imagePosition}
            isViewMode={isViewMode}
            isEditingLocation={isEditingLocation}
            onPhotoClick={onPhotoClick}
            onLocationChange={onLocationChange}
            onImagePositionChange={onImagePositionChange}
          />
        </div>

        {/* Back */}
        <div className="postcard-face back" ref={backRef}>
          <PostcardBack
            borderStyle={borderStyle}
            message={message}
            addressLines={addressLines}
            isViewMode={isViewMode}
            selectedStamp={selectedStamp}
            onMessageChange={onMessageChange}
            onAddressChange={onAddressChange}
            onStampClick={onStampClick}
          />
        </div>
      </div>

      {/* Control Buttons */}
      {photoUrl && <div className="controls">
        {!isViewMode && (
          <>
            {/* Location */}
            <div className="control-position top-left">
              <ControlButton
                icon={<Navigation size={15} />}
                onClick={onLocationToggle}
                isActive={showLocation}
                title="Location"
              />
            </div>

            {/* Border */}
            <div className="control-position top-right">
              <ControlButton
                icon={<RectangleHorizontal size={15} />}
                onClick={() => onPanelToggle(activePanel === 'border' ? null : 'border')}
                title="Border"
              />
              {activePanel === 'border' && (
                <BorderPicker
                  selectedBorder={borderStyle}
                  onSelect={onBorderSelect}
                />
              )}
            </div>

            {/* Edit/Filter */}
            <div className="control-position top-center">
              <ControlButton
                icon={<Wand2 size={15} />}
                onClick={() => onPanelToggle(activePanel === 'filter' ? null : 'filter')}
                title="Filters"
              />
              {activePanel === 'filter' && (
                <FilterPicker
                  selectedFilter={filter}
                  onSelect={onFilterSelect}
                />
              )}
            </div>

            {/* Download */}
            <div className="control-position right-center">
              <ControlButton
                icon={<ArrowDownToLine size={15} />}
                onClick={onDownload}
                title="Download"
              />
            </div>

            {/* Share */}
            <div className="control-position bottom-right">
              <ControlButton
                icon={<Share2 size={15} />}
                onClick={onShare}
                title="Share"
              />
            </div>
          </>
        )}

        {isViewMode && (
          <div className="control-position bottom-right">
            <ControlButton
              icon={<ArrowDownToLine size={15} />}
              onClick={onDownload}
              title="Download"
            />
          </div>
        )}
      </div>}
    </div>
  )
}

export default Postcard
