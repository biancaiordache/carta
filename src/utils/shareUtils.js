// Convert blob URL to base64 data URL
function blobToDataUrl(blobUrl) {
  return new Promise((resolve, reject) => {
    fetch(blobUrl)
      .then(res => res.blob())
      .then(blob => {
        const reader = new FileReader()
        reader.onloadend = () => resolve(reader.result)
        reader.onerror = reject
        reader.readAsDataURL(blob)
      })
      .catch(reject)
  })
}

// Compress string using deflate via CompressionStream API
async function compressString(str) {
  const encoder = new TextEncoder()
  const stream = new Blob([encoder.encode(str)])
    .stream()
    .pipeThrough(new CompressionStream('deflate'))
  const compressed = await new Response(stream).arrayBuffer()
  // Convert to URL-safe base64
  const bytes = new Uint8Array(compressed)
  let binary = ''
  bytes.forEach(b => binary += String.fromCharCode(b))
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

// Decompress URL-safe base64 back to string
async function decompressString(encoded) {
  // Restore standard base64
  let base64 = encoded.replace(/-/g, '+').replace(/_/g, '/')
  while (base64.length % 4) base64 += '='
  const binary = atob(base64)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)

  const stream = new Blob([bytes])
    .stream()
    .pipeThrough(new DecompressionStream('deflate'))
  const decompressed = await new Response(stream).text()
  return decompressed
}

// Encode postcard state for sharing
export async function encodePostcardState(state) {
  const data = {
    filter: state.filter,
    borderStyle: state.borderStyle,
    location: state.location,
    showLocation: state.showLocation,
    message: state.message,
    addressLines: state.addressLines,
    imagePosition: state.imagePosition,
  }

  // Convert photo blob URL to data URL if needed
  if (state.photoUrl) {
    try {
      if (state.photoUrl.startsWith('blob:')) {
        data.photoUrl = await blobToDataUrl(state.photoUrl)
      } else {
        data.photoUrl = state.photoUrl
      }
    } catch {
      // Skip photo if conversion fails
    }
  }

  // Include stamp data
  if (state.selectedStamp) {
    data.selectedStamp = state.selectedStamp
  }

  const json = JSON.stringify(data)
  const compressed = await compressString(json)
  return compressed
}

// Decode postcard state from URL parameter
export async function decodePostcardState(encoded) {
  try {
    const json = await decompressString(encoded)
    return JSON.parse(json)
  } catch (err) {
    console.error('Failed to decode postcard state:', err)
    return null
  }
}

// Generate shareable URL
export async function generateShareUrl(state) {
  const encoded = await encodePostcardState(state)
  const baseUrl = window.location.origin + window.location.pathname
  return `${baseUrl}?mode=view&data=${encoded}`
}
