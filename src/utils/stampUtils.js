// Apply scalloped edges to an image URL and return a data URL
export function applyScallopedEdges(imageUrl) {
  return new Promise((resolve) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      const W = 100
      const H = 120
      const scallop = 8
      const depth = 4

      const canvas = document.createElement('canvas')
      canvas.width = W
      canvas.height = H
      const ctx = canvas.getContext('2d')

      // Build scalloped clip path
      ctx.beginPath()

      // Top edge (left to right)
      for (let x = 0; x < W; x += scallop) {
        ctx.arc(x + scallop / 2, depth, scallop / 2, Math.PI, 0, false)
      }

      // Right edge (top to bottom)
      for (let y = depth; y < H - depth; y += scallop) {
        ctx.arc(W - depth, y + scallop / 2, scallop / 2, -Math.PI / 2, Math.PI / 2, false)
      }

      // Bottom edge (right to left)
      for (let x = W; x > 0; x -= scallop) {
        ctx.arc(x - scallop / 2, H - depth, scallop / 2, 0, Math.PI, false)
      }

      // Left edge (bottom to top)
      for (let y = H - depth; y > depth; y -= scallop) {
        ctx.arc(depth, y - scallop / 2, scallop / 2, Math.PI / 2, -Math.PI / 2, false)
      }

      ctx.closePath()
      ctx.clip()

      // Draw image inside the clipped scalloped shape
      ctx.drawImage(img, 0, 0, W, H)

      resolve(canvas.toDataURL('image/png'))
    }
    img.onerror = () => resolve(imageUrl)
    img.src = imageUrl
  })
}
