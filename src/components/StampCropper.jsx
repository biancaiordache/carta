import { useRef, useState, useEffect } from 'react'
import { X } from 'lucide-react'

function StampCropper({ onSave, onCancel }) {
  const fileInputRef = useRef(null)
  const canvasRef = useRef(null)
  const [image, setImage] = useState(null)
  const [imageSize, setImageSize] = useState({ w: 0, h: 0 })
  const [cropBox, setCropBox] = useState(null)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [cropStart, setCropStart] = useState({ x: 0, y: 0 })
  const openedRef = useRef(false)

  const CANVAS_MAX = 300

  // Open file picker once on mount
  useEffect(() => {
    if (!openedRef.current && fileInputRef.current) {
      openedRef.current = true
      // Small delay to ensure DOM is ready
      setTimeout(() => fileInputRef.current?.click(), 50)
    }
  }, [])

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) {
      onCancel()
      return
    }

    const reader = new FileReader()
    reader.onload = (event) => {
      const img = new Image()
      img.onload = () => {
        setImage(img)

        const scale = Math.min(CANVAS_MAX / img.width, CANVAS_MAX / img.height)
        const w = Math.round(img.width * scale)
        const h = Math.round(img.height * scale)
        setImageSize({ w, h, scale })

        const cropW = 100
        const cropH = 120
        setCropBox({
          x: (w - cropW) / 2,
          y: (h - cropH) / 2,
          w: cropW,
          h: cropH
        })
      }
      img.src = event.target?.result
    }
    reader.readAsDataURL(file)
  }

  // Draw canvas
  useEffect(() => {
    if (!image || !canvasRef.current || !cropBox) return
    const canvas = canvasRef.current
    canvas.width = imageSize.w
    canvas.height = imageSize.h
    const ctx = canvas.getContext('2d')

    ctx.drawImage(image, 0, 0, imageSize.w, imageSize.h)

    ctx.fillStyle = 'rgba(0,0,0,0.4)'
    ctx.fillRect(0, 0, imageSize.w, imageSize.h)
    ctx.clearRect(cropBox.x, cropBox.y, cropBox.w, cropBox.h)
    ctx.drawImage(
      image,
      cropBox.x / imageSize.w * image.width,
      cropBox.y / imageSize.h * image.height,
      cropBox.w / imageSize.w * image.width,
      cropBox.h / imageSize.h * image.height,
      cropBox.x, cropBox.y, cropBox.w, cropBox.h
    )

    ctx.strokeStyle = '#fff'
    ctx.lineWidth = 2
    ctx.setLineDash([6, 4])
    ctx.strokeRect(cropBox.x, cropBox.y, cropBox.w, cropBox.h)
    ctx.setLineDash([])
  }, [image, imageSize, cropBox])

  const handleMouseDown = (e) => {
    if (!cropBox) return
    const rect = canvasRef.current.getBoundingClientRect()
    const scaleX = imageSize.w / rect.width
    const scaleY = imageSize.h / rect.height
    const mx = (e.clientX - rect.left) * scaleX
    const my = (e.clientY - rect.top) * scaleY

    if (mx >= cropBox.x && mx <= cropBox.x + cropBox.w &&
        my >= cropBox.y && my <= cropBox.y + cropBox.h) {
      setIsDragging(true)
      setDragStart({ x: e.clientX, y: e.clientY })
      setCropStart({ x: cropBox.x, y: cropBox.y })
    }
  }

  const handleMouseMove = (e) => {
    if (!isDragging || !cropBox) return
    const rect = canvasRef.current.getBoundingClientRect()
    const scaleX = imageSize.w / rect.width
    const scaleY = imageSize.h / rect.height
    const dx = (e.clientX - dragStart.x) * scaleX
    const dy = (e.clientY - dragStart.y) * scaleY

    const newX = Math.max(0, Math.min(cropStart.x + dx, imageSize.w - cropBox.w))
    const newY = Math.max(0, Math.min(cropStart.y + dy, imageSize.h - cropBox.h))

    setCropBox(prev => ({ ...prev, x: newX, y: newY }))
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleSave = () => {
    if (!image || !cropBox) return

    const srcX = cropBox.x / imageSize.w * image.width
    const srcY = cropBox.y / imageSize.h * image.height
    const srcW = cropBox.w / imageSize.w * image.width
    const srcH = cropBox.h / imageSize.h * image.height

    const W = 100
    const H = 120
    const scallop = 8
    const depth = 4

    const canvas = document.createElement('canvas')
    canvas.width = W
    canvas.height = H
    const ctx = canvas.getContext('2d')

    ctx.beginPath()
    for (let x = 0; x < W; x += scallop) {
      ctx.arc(x + scallop / 2, depth, scallop / 2, Math.PI, 0, false)
    }
    for (let y = depth; y < H - depth; y += scallop) {
      ctx.arc(W - depth, y + scallop / 2, scallop / 2, -Math.PI / 2, Math.PI / 2, false)
    }
    for (let x = W; x > 0; x -= scallop) {
      ctx.arc(x - scallop / 2, H - depth, scallop / 2, 0, Math.PI, false)
    }
    for (let y = H - depth; y > depth; y -= scallop) {
      ctx.arc(depth, y - scallop / 2, scallop / 2, Math.PI / 2, -Math.PI / 2, false)
    }
    ctx.closePath()
    ctx.clip()

    ctx.drawImage(image, srcX, srcY, srcW, srcH, 0, 0, W, H)

    const stampData = canvas.toDataURL('image/png')
    onSave({ data: stampData })
  }

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        style={{ display: 'none' }}
      />

      {image && (
        <div className="stamp-cropper-overlay">
          <div className="stamp-cropper-modal">
            <div className="stamp-cropper-header">
              <h2>Create Custom Stamp</h2>
              <button className="stamp-cropper-close" onClick={onCancel}>
                <X size={20} />
              </button>
            </div>

            <div className="stamp-cropper-container">
              <p className="stamp-cropper-instructions">Drag the selection to position your stamp</p>
              <canvas
                ref={canvasRef}
                className="stamp-cropper-canvas"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
              />

              <div className="stamp-cropper-controls">
                <button className="stamp-cropper-btn secondary" onClick={onCancel}>
                  Cancel
                </button>
                <button className="stamp-cropper-btn primary" onClick={handleSave}>
                  Save Stamp
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default StampCropper
