import { useState, useEffect } from 'react'
import { Copy, X } from 'lucide-react'
import { generateShareUrl } from '../utils/shareUtils'

function ShareModal({
  photoUrl,
  filter,
  borderStyle,
  location,
  showLocation,
  message,
  addressLines,
  imagePosition,
  selectedStamp,
  onClose
}) {
  const [copied, setCopied] = useState(false)
  const [shareUrl, setShareUrl] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const generate = async () => {
      const url = await generateShareUrl({
        photoUrl,
        filter,
        borderStyle,
        location,
        showLocation,
        message,
        addressLines,
        imagePosition,
        selectedStamp
      })
      setShareUrl(url)
      setLoading(false)
    }
    generate()
  }, [])

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="share-modal-overlay">
      <div className="share-modal">
        <div className="share-modal-header">
          <h2>Share Your Postcard</h2>
          <button className="share-modal-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <p className="share-modal-text">
          Send this link to let someone view and flip your postcard:
        </p>

        <div className="share-url-container">
          <input
            type="text"
            className="share-url-input"
            value={loading ? 'Generating link...' : shareUrl}
            readOnly
          />
          <button className="share-copy-button" onClick={handleCopy} disabled={loading}>
            <Copy size={16} />
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>

        <p className="share-modal-note">
          The recipient can view your postcard and flip between front and back. No editing.
        </p>
      </div>
    </div>
  )
}

export default ShareModal
