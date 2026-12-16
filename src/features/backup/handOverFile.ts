/** Phones open their share menu (Files, Drive, mail). Computers download the file instead. */
export function canShare(file: File): boolean {
  return matchMedia('(pointer: coarse)').matches && !!navigator.canShare?.({ files: [file] })
}

/** Returns false when the person closed the share menu without choosing anything. */
export async function handOverFile(file: File): Promise<boolean> {
  if (canShare(file)) {
    try {
      await navigator.share({ files: [file] })
      return true
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return false
      throw error
    }
  }
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = url
  link.download = file.name
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 60_000) // The download needs a moment to start.
  return true
}
