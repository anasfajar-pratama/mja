export const mediaUrl = (path?: string | null): string => {
  if (!path) return ''
  if (/^https?:\/\//.test(path)) return path
  return `/storage/${path.replace(/^\/+/, '')}`
}

export const youTubeId = (url?: string | null): string | null => {
  if (!url) return null
  const match = url.match(
    /(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/,
  )
  return match ? match[1] : null
}

export const youTubeEmbedUrl = (url?: string | null): string => {
  const id = youTubeId(url)
  if (!id) return ''
  const params = new URLSearchParams({
    autoplay: '1',
    mute: '1',
    loop: '1',
    playlist: id,
    controls: '0',
    rel: '0',
    modestbranding: '1',
    playsinline: '1',
    iv_load_policy: '3',
    disablekb: '1',
    fs: '0',
  })
  return `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`
}
