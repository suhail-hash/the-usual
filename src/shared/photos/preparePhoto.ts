export interface PreparedPhoto {
  full: Blob
  thumb: Blob
}

/** Phone photos are several megabytes. This makes a sharp copy and a small one for lists. */
export async function preparePhoto(file: Blob): Promise<PreparedPhoto> {
  const url = URL.createObjectURL(file)
  try {
    const image = new Image()
    image.src = url
    await image.decode()
    return { full: await shrink(image, 1200), thumb: await shrink(image, 400) }
  } finally {
    URL.revokeObjectURL(url)
  }
}

async function shrink(image: HTMLImageElement, longestSide: number): Promise<Blob> {
  const scale = Math.min(1, longestSide / Math.max(image.naturalWidth, image.naturalHeight))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(image.naturalWidth * scale)
  canvas.height = Math.round(image.naturalHeight * scale)
  const context = canvas.getContext('2d')
  if (!context) throw new Error('This browser cannot draw images')
  context.drawImage(image, 0, 0, canvas.width, canvas.height)
  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('Could not shrink the photo'))),
      'image/jpeg',
      0.82,
    ),
  )
}
