import { useState, useEffect } from 'react'
import StampCropper from './StampCropper'
import { X, Plus } from 'lucide-react'
import { applyScallopedEdges } from '../utils/stampUtils'

const PREDEFINED_STAMPS = [
  {
    id: 'liberty',
    name: 'Statue of Liberty',
    url: 'https://images.unsplash.com/photo-1503174971373-b1f69850bded?w=200&h=240&fit=crop'
  },
  {
    id: 'eiffel',
    name: 'Eiffel Tower',
    url: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=200&h=240&fit=crop'
  },
  {
    id: 'colosseum',
    name: 'Colosseum',
    url: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=200&h=240&fit=crop'
  },
  {
    id: 'fuji',
    name: 'Mount Fuji',
    url: 'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=200&h=240&fit=crop'
  }
]

function StampBook({
  selectedStamp,
  customStamps,
  onSelectStamp,
  onAddCustomStamp,
  onClose
}) {
  const [showCropper, setShowCropper] = useState(false)
  const [processedStamps, setProcessedStamps] = useState({})

  useEffect(() => {
    PREDEFINED_STAMPS.forEach(async (stamp) => {
      const processed = await applyScallopedEdges(stamp.url)
      setProcessedStamps(prev => ({ ...prev, [stamp.id]: processed }))
    })
  }, [])

  const handleSelectPredefined = async (stamp) => {
    const processed = processedStamps[stamp.id] || await applyScallopedEdges(stamp.url)
    onSelectStamp({ ...stamp, data: processed })
  }

  if (showCropper) {
    return (
      <StampCropper
        autoOpen
        onSave={(stampData) => {
          onAddCustomStamp(stampData)
          setShowCropper(false)
        }}
        onCancel={() => setShowCropper(false)}
      />
    )
  }

  // Build 4 slots for custom stamps
  const customSlots = [0, 1, 2, 3]

  return (
    <div className="stamp-book-overlay" onClick={onClose}>
      <div className="stamp-book" onClick={(e) => e.stopPropagation()}>
        {/* Spine */}
        <div className="stamp-book-spine" />

        {/* Left page - Collection */}
        <div className="stamp-book-page left">
          <div className="stamp-page-grid">
            {PREDEFINED_STAMPS.map((stamp) => (
              <button
                key={stamp.id}
                className={`stamp-slot ${selectedStamp?.id === stamp.id ? 'selected' : ''}`}
                onClick={() => handleSelectPredefined(stamp)}
              >
                <img src={processedStamps[stamp.id] || stamp.url} alt={stamp.name} />
              </button>
            ))}
          </div>
        </div>

        {/* Right page - My Stamps */}
        <div className="stamp-book-page right">
          <button className="stamp-book-close-btn" onClick={onClose}>
            <X size={16} />
          </button>
          <div className="stamp-page-grid">
            {customSlots.map((idx) => {
              const stamp = customStamps[idx]
              if (stamp) {
                return (
                  <button
                    key={idx}
                    className={`stamp-slot ${selectedStamp?.id === `custom-${idx}` ? 'selected' : ''}`}
                    onClick={() => onSelectStamp({ id: `custom-${idx}`, ...stamp })}
                  >
                    <img src={stamp.data} alt="Custom stamp" />
                  </button>
                )
              }
              return (
                <button
                  key={idx}
                  className="stamp-slot empty"
                  onClick={() => setShowCropper(true)}
                >
                  <Plus size={16} />
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default StampBook
