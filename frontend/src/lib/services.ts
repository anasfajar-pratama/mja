import type { Service } from '../types'

export const SERVICE_GROUP_ORDER = ['Soft Services', 'Support Services', 'Hard Services']

export function groupServices(services: Service[]): [string, Service[]][] {
  const groups = new Map<string, Service[]>()
  for (const service of services) {
    const key = service.category || 'Layanan Lainnya'
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key)!.push(service)
  }
  return Array.from(groups.entries()).sort((a, b) => {
    const ai = SERVICE_GROUP_ORDER.indexOf(a[0])
    const bi = SERVICE_GROUP_ORDER.indexOf(b[0])
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi)
  })
}

export function chipClass(label: string, index: number) {
  if (label.trim().startsWith('+')) return 'chip chip-blue'
  if (index === 0) return 'chip chip-highlight'
  return 'chip'
}
