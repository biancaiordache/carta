import { useState, useRef, useEffect } from 'react'
import html2canvas from 'html2canvas'
import Postcard from './components/Postcard'
import ShareModal from './components/ShareModal'
import StampBook from './components/StampBook'
import { decodePostcardState } from './utils/shareUtils'

function App() {
  const [photoUrl, setPhotoUrl] = useState(null)
  const [isFlipped, setIsFlipped] = useState(false)
  const [filter, setFilter] = useState('none')
  const [borderStyle, setBorderStyle] = useState('mat')
  const [imagePosition, setImagePosition] = useState({ x: 50, y: 50 })
  const [location, setLocation] = useState('')
  const [showLocation, setShowLocation] = useState(false)
  const [activePanel, setActivePanel] = useState(null)
  const [message, setMessage] = useState('')
  const [addressLines, setAddressLines] = useState(['', '', '', '', ''])
  const [isViewMode, setIsViewMode] = useState(false)
  const [showShareModal, setShowShareModal] = useState(false)
  const [isEditingLocation, setIsEditingLocation] = useState(false)
  const [selectedStamp, setSelectedStamp] = useState(null)
  const [customStamps, setCustomStamps] = useState([])
  const [showStampBook, setShowStampBook] = useState(false)

  const fileInputRef = useRef(null)
  const frontRef = useRef(null)
  const backRef = useRef(null)

  // Check for view mode on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const mode = params.get('mode')
    const data = params.get('data')

    if (mode === 'view' && data) {
      decodePostcardState(data).then(decodedState => {
        if (decodedState) {
          setIsViewMode(true)
          setPhotoUrl(decodedState.photoUrl || null)
          setFilter(decodedState.filter || 'none')
          setBorderStyle(decodedState.borderStyle || 'mat')
          setLocation(decodedState.location || '')
          setShowLocation(decodedState.showLocation || false)
          setMessage(decodedState.message || '')
          setAddressLines(decodedState.addressLines || ['', '', '', '', ''])
          setImagePosition(decodedState.imagePosition || { x: 50, y: 50 })
          setSelectedStamp(decodedState.selectedStamp || null)
          setCustomStamps(decodedState.customStamps || [])
        }
      })
    }
  }, [])

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setPhotoUrl(url)
      setIsFlipped(false)
      setActivePanel(null)
    }
  }

  const handleDownload = async () => {
    const captureRef = isFlipped ? backRef : frontRef
    if (!captureRef.current) return

    try {
      const canvas = await html2canvas(captureRef.current, {
        useCORS: true,
        backgroundColor: null,
        scale: 1
      })

      const link = document.createElement('a')
      link.href = canvas.toDataURL('image/png')
      link.download = `carta-${Date.now()}.png`
      link.click()
    } catch (err) {
      console.error('Download failed:', err)
    }
  }

  const handleAddressChange = (index, value) => {
    const newLines = [...addressLines]
    newLines[index] = value
    setAddressLines(newLines)
  }

  return (
    <div className="app">
      <div className="wordmark">carta</div>

      <Postcard
        photoUrl={photoUrl}
        isFlipped={isFlipped}
        filter={filter}
        borderStyle={borderStyle}
        location={location}
        showLocation={showLocation}
        activePanel={activePanel}
        message={message}
        addressLines={addressLines}
        imagePosition={imagePosition}
        frontRef={frontRef}
        backRef={backRef}
        isViewMode={isViewMode}
        isEditingLocation={isEditingLocation}
        selectedStamp={selectedStamp}
        customStamps={customStamps}
        onPhotoClick={() => !isViewMode && fileInputRef.current?.click()}
        onFlip={() => setIsFlipped(!isFlipped)}
        onFilterSelect={(f) => { setFilter(f); setActivePanel(null) }}
        onBorderSelect={(b) => { setBorderStyle(b); setActivePanel(null) }}
        onLocationToggle={() => {
          setShowLocation(!showLocation)
          setIsEditingLocation(!isEditingLocation)
        }}
        onLocationChange={setLocation}
        onDownload={handleDownload}
        onShare={() => setShowShareModal(true)}
        onStampClick={() => setShowStampBook(true)}
        onPanelToggle={setActivePanel}
        onMessageChange={setMessage}
        onAddressChange={handleAddressChange}
        onImagePositionChange={setImagePosition}
      />

      {!isViewMode && (
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          style={{ display: 'none' }}
        />
      )}

      {showShareModal && (
        <ShareModal
          photoUrl={photoUrl}
          filter={filter}
          borderStyle={borderStyle}
          location={location}
          showLocation={showLocation}
          message={message}
          addressLines={addressLines}
          imagePosition={imagePosition}
          selectedStamp={selectedStamp}
          customStamps={customStamps}
          onClose={() => setShowShareModal(false)}
        />
      )}

      {showStampBook && (
        <StampBook
          selectedStamp={selectedStamp}
          customStamps={customStamps}
          onSelectStamp={setSelectedStamp}
          onAddCustomStamp={(stamp) => setCustomStamps([...customStamps, stamp])}
          onClose={() => setShowStampBook(false)}
        />
      )}
    </div>
  )
}

export default App
