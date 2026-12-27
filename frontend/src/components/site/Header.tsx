import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import type { Industry, Service, SettingMap } from '../../types'
import { mediaUrl } from '../../lib/media'

const SERVICE_GROUP_ORDER = ['Soft Services', 'Support Services', 'Hard Services']

type MenuLink = { label: string; href: string }
type MenuGroup = { title: string; links: MenuLink[] }
type MenuDef = { key: string; label: string; groups: MenuGroup[] }

function groupServices(services: Service[]) {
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

export default function Header({
  settings,
  services,
  industries,
}: {
  settings: SettingMap
  services: Service[]
  industries: Industry[]
}) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const linkHref = (href: string) => (!onHome && href.startsWith('#') ? `/${href}` : href)

  const closeAll = () => {
    setOpen(false)
    setActive(null)
  }

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) {
        setActive(null)
        setOpen(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActive(null)
        setOpen(false)
      }
    }
    document.addEventListener('click', onDocClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('click', onDocClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  const serviceGroups = groupServices(services)

  const menu: MenuDef[] = [
    {
      key: 'layanan',
      label: 'Layanan Kami',
      groups: [
        ...serviceGroups.map(([group, items]) => ({
          title: group,
          links: items.map((service) => ({ label: service.title, href: `#layanan-${service.slug}` })),
        })),
        { title: 'Semua Layanan', links: [{ label: 'Lihat semua layanan', href: '#layanan' }] },
      ],
    },
    {
      key: 'industri',
      label: 'Industri',
      groups: [
        { title: 'Industri', links: industries.map((industry) => ({ label: industry.name, href: '#industri' })) },
        { title: 'Semua Industri', links: [{ label: 'Lihat semua industri', href: '#industri' }] },
      ],
    },
    {
      key: 'keunggulan',
      label: 'Keunggulan Kami',
      groups: [
        {
          title: 'Pendekatan',
          links: [
            { label: 'Pendekatan Kami', href: '#pendekatan' },
            { label: 'Solusi Cerdas', href: '#pendekatan' },
            { label: 'Orang-orang yang Peduli', href: '#pendekatan' },
          ],
        },
        {
          title: 'Kredensial',
          links: [
            { label: 'Legalitas & Sertifikasi', href: '#legalitas' },
            { label: 'Mitra & Customer', href: '#customer' },
            { label: 'Jangkauan Layanan', href: '#kontak' },
          ],
        },
      ],
    },
    {
      key: 'tentang',
      label: 'Tentang Kami',
      groups: [
        {
          title: 'Tentang Kami',
          links: [
            { label: 'Tentang Kami', href: '#tentang' },
            { label: 'Visi, Misi & Nilai ROYAL', href: '#strategic' },
            { label: 'Legalitas & Sertifikasi', href: '#legalitas' },
            { label: 'Kontak Kami', href: '#kontak' },
          ],
        },
      ],
    },
    {
      key: 'wawasan',
      label: 'Wawasan',
      groups: [
        {
          title: 'Wawasan',
          links: [
            { label: 'Cerita Pelanggan', href: '#testimoni' },
            { label: 'Cerita Karyawan', href: '#gallery' },
            { label: 'FAQ', href: '#faq' },
          ],
        },
      ],
    },
  ]

  return (
    <header className="site-header">
      <div className="container nav">
        <a className="brand" href={linkHref('#top')} onClick={closeAll}>
          <img src={mediaUrl(settings['brand.logo'])} alt={settings['brand.name'] || 'Logo'} />
          <span>
            {settings['brand.name']}
            <small>{settings['brand.tagline']}</small>
          </span>
        </a>
        <button
          className="menu"
          type="button"
          aria-label="Buka menu navigasi"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true">☰</span>
        </button>
        <nav ref={navRef} className={`navlinks${open ? ' open' : ''}`} aria-label="Menu utama">
          {menu.map((item) => (
            <div className={`nav-item${active === item.key ? ' open' : ''}`} key={item.key}>
              <button
                className="nav-trigger"
                type="button"
                aria-expanded={active === item.key}
                onClick={() => setActive((cur) => (cur === item.key ? null : item.key))}
              >
                {item.label} <span className="nav-caret" aria-hidden="true">▾</span>
              </button>
              <div className="mega-panel">
                <div className="mega-inner">
                  {item.groups.map((group) => (
                    <div className="mega-col" key={group.title}>
                      <div className="mega-title">{group.title}</div>
                      {group.links.map((link) => (
                        <a key={link.label + link.href} href={linkHref(link.href)} onClick={closeAll}>
                          {link.label}
                        </a>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
          <a className="navcta" href={linkHref('#kontak')} onClick={closeAll}>
            Kontak Kami
          </a>
        </nav>
      </div>
    </header>
  )
}
