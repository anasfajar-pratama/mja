export const mediaUrl = (path?: string | null): string => {
  if (!path) return ''
  if (/^https?:\/\//.test(path)) return path
  return `/storage/${path.replace(/^\/+/, '')}`
}
