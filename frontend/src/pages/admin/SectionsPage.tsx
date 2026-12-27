import { useCallback, useEffect, useRef, useState } from 'react'
import { api } from '../../api/client'

interface AdminSection {
  id: number
  key: string
  label: string
  description: string
  sort: number
  is_active: boolean
}

interface AdminSectionPage {
  key: string
  label: string
  description: string
  sections: AdminSection[]
}

export default function SectionsPage() {
  const [pages, setPages] = useState<AdminSectionPage[]>([])
  const [activePage, setActivePage] = useState('')
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const timerRef = useRef<number | undefined>(undefined)

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const { data } = await api.get<{ pages: AdminSectionPage[] }>('/admin/page-sections')
      setPages(data.pages)
      setActivePage((current) => current || data.pages[0]?.key || '')
    } catch {
      setError('Gagal memuat daftar section.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
    return () => window.clearTimeout(timerRef.current)
  }, [load])

  const flash = (text: string) => {
    setMessage(text)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setMessage(''), 2400)
  }

  const current = pages.find((p) => p.key === activePage) || pages[0]

  const updatePageSections = (pageKey: string, updater: (sections: AdminSection[]) => AdminSection[]) => {
    setPages((prev) => prev.map((p) => (p.key === pageKey ? { ...p, sections: updater(p.sections) } : p)))
  }

  const toggle = async (section: AdminSection) => {
    if (!current) return
    const nextActive = !section.is_active
    setBusy(true)
    setError('')
    try {
      const { data } = await api.patch<AdminSection>(`/admin/page-sections/${section.id}/active`, {
        is_active: nextActive,
      })
      updatePageSections(current.key, (sections) =>
        sections.map((s) => (s.id === section.id ? { ...s, is_active: data.is_active } : s)),
      )
      flash(nextActive ? `Section "${section.label}" ditampilkan.` : `Section "${section.label}" disembunyikan.`)
    } catch {
      setError('Gagal mengubah status section.')
    } finally {
      setBusy(false)
    }
  }

  const move = async (index: number, direction: -1 | 1) => {
    if (!current) return
    const target = index + direction
    if (target < 0 || target >= current.sections.length) return

    const next = [...current.sections]
    const [moved] = next.splice(index, 1)
    next.splice(target, 0, moved)
    const normalized = next.map((s, i) => ({ ...s, sort: i + 1 }))

    const pageKey = current.key
    setBusy(true)
    setError('')
    updatePageSections(pageKey, () => normalized)

    try {
      await api.post('/admin/page-sections/reorder', {
        page: pageKey,
        keys: normalized.map((s) => s.key),
      })
      flash('Urutan section tersimpan.')
    } catch {
      setError('Gagal menyimpan urutan section.')
      load()
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <div className="adm-top">
        <div>
          <h1>Kelola Section</h1>
          <small>Atur urutan dan tampilkan/sembunyikan section halaman</small>
        </div>
      </div>

      <div className="adm-content">
        {error && <div className="adm-alert error">{error}</div>}
        {message && <div className="adm-alert ok">{message}</div>}

        {loading ? (
          <div className="adm-card">Memuat…</div>
        ) : (
          <>
            <div className="adm-tabs">
              {pages.map((p) => (
                <button
                  key={p.key}
                  type="button"
                  className={`adm-tab${current?.key === p.key ? ' active' : ''}`}
                  onClick={() => setActivePage(p.key)}
                >
                  {p.label}
                </button>
              ))}
            </div>

            {current && (
              <div className="adm-card">
                <div className="adm-section-head">
                  <div>
                    <h3>{current.label}</h3>
                    <p>{current.description}</p>
                  </div>
                  <a
                    className="adm-btn ghost sm"
                    href={current.key === 'home' ? '/' : `/${current.key === 'speakup' ? 'speak-up' : current.key}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Lihat Halaman
                  </a>
                </div>

                <div className="adm-section-list">
                  {current.sections.map((section, index) => (
                    <div className={`adm-section-item${section.is_active ? '' : ' off'}`} key={section.key}>
                      <div className="adm-section-order">
                        <span className="adm-section-num">{index + 1}</span>
                        <div className="adm-order-btns">
                          <button
                            type="button"
                            className="adm-icon-btn"
                            disabled={busy || index === 0}
                            onClick={() => move(index, -1)}
                            aria-label={`Naikkan section ${section.label}`}
                            title="Naikkan"
                          >
                            ▲
                          </button>
                          <button
                            type="button"
                            className="adm-icon-btn"
                            disabled={busy || index === current.sections.length - 1}
                            onClick={() => move(index, 1)}
                            aria-label={`Turunkan section ${section.label}`}
                            title="Turunkan"
                          >
                            ▼
                          </button>
                        </div>
                      </div>

                      <div className="adm-section-info">
                        <b>{section.label}</b>
                        <small>{section.description}</small>
                      </div>

                      <button
                        type="button"
                        className={`adm-switch${section.is_active ? ' on' : ''}`}
                        role="switch"
                        aria-checked={section.is_active}
                        aria-label={`${section.is_active ? 'Nonaktifkan' : 'Aktifkan'} section ${section.label}`}
                        disabled={busy}
                        onClick={() => toggle(section)}
                      >
                        <span className="adm-switch-knob" />
                        <span className="adm-switch-label">{section.is_active ? 'Tampil' : 'Disembunyikan'}</span>
                      </button>
                    </div>
                  ))}
                </div>

                <p className="adm-section-foot">
                  Perubahan urutan dan status langsung tersimpan otomatis. Section yang disembunyikan tidak tampil di
                  situs publik.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </>
  )
}
