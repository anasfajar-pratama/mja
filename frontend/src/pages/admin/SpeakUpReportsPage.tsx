import { useCallback, useEffect, useMemo, useState } from 'react'
import { api } from '../../api/client'
import { mediaUrl } from '../../lib/media'
import type { SpeakUpReport } from '../../types'

const STATUS_LABELS: Record<string, string> = {
  baru: 'Baru',
  diproses: 'Diproses',
  selesai: 'Selesai',
}

const RELATION_LABELS: Record<string, string> = {
  karyawan: 'Karyawan',
  mitra: 'Mitra Bisnis / Vendor',
  pelanggan: 'Pelanggan',
  masyarakat: 'Masyarakat Umum',
  lainnya: 'Lainnya',
}

const STATUS_CLASS: Record<string, string> = {
  baru: 'info',
  diproses: 'warn',
  selesai: 'on',
}

const formatDate = (value?: string | null) => {
  if (!value) return '-'
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return value
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' })
}

const formatDateTime = (value?: string | null) => {
  if (!value) return '-'
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return value
  return d.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function SpeakUpReportsPage() {
  const [reports, setReports] = useState<SpeakUpReport[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [active, setActive] = useState<SpeakUpReport | null>(null)
  const [draftStatus, setDraftStatus] = useState<SpeakUpReport['status']>('baru')
  const [draftNote, setDraftNote] = useState('')
  const [saving, setSaving] = useState(false)
  const [detailError, setDetailError] = useState('')
  const [detailMessage, setDetailMessage] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const { data } = await api.get<SpeakUpReport[]>('/admin/speak-up-reports')
      setReports(data)
    } catch {
      setError('Gagal memuat laporan Speak Up.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return reports
    return reports.filter((r) => JSON.stringify(r).toLowerCase().includes(q))
  }, [reports, query])

  const openDetail = (report: SpeakUpReport) => {
    setActive(report)
    setDraftStatus(report.status)
    setDraftNote(report.admin_note || '')
    setDetailError('')
    setDetailMessage('')
  }

  const saveDetail = async () => {
    if (!active) return
    setSaving(true)
    setDetailError('')
    setDetailMessage('')
    try {
      const { data } = await api.put<SpeakUpReport>(`/admin/speak-up-reports/${active.id}`, {
        status: draftStatus,
        admin_note: draftNote.trim() || null,
      })
      setReports((prev) => prev.map((r) => (r.id === data.id ? data : r)))
      setActive(data)
      setDetailMessage('Tindak lanjut laporan tersimpan.')
    } catch {
      setDetailError('Gagal menyimpan tindak lanjut laporan.')
    } finally {
      setSaving(false)
    }
  }

  const remove = async (report: SpeakUpReport) => {
    if (!window.confirm(`Hapus laporan ${report.reference}? Tindakan ini tidak dapat dibatalkan.`)) return
    setError('')
    try {
      await api.delete(`/admin/speak-up-reports/${report.id}`)
      if (active?.id === report.id) setActive(null)
      setReports((prev) => prev.filter((r) => r.id !== report.id))
    } catch {
      setError('Gagal menghapus laporan.')
    }
  }

  return (
    <>
      <div className="adm-top">
        <div>
          <h1>Laporan Speak Up</h1>
          <small>{reports.length} laporan pengaduan masuk</small>
        </div>
      </div>

      <div className="adm-content">
        {error && <div className="adm-alert error">{error}</div>}

        <div className="adm-toolbar">
          <input
            type="text"
            placeholder="Cari referensi, pelapor, kategori…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ padding: '9px 12px', border: '1px solid var(--adm-line)', borderRadius: 9, minWidth: 240, fontSize: 13.5 }}
          />
          <small style={{ color: 'var(--adm-muted)' }}>
            Menampilkan {filtered.length} dari {reports.length}
          </small>
        </div>

        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead>
              <tr>
                <th style={{ width: 150 }}>Referensi</th>
                <th style={{ width: 150 }}>Tanggal</th>
                <th>Pelapor</th>
                <th>Kategori</th>
                <th style={{ width: 105 }}>Status</th>
                <th style={{ width: 150 }}></th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: 28, color: 'var(--adm-muted)' }}>
                    Memuat…
                  </td>
                </tr>
              )}
              {!loading && filtered.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: 28, color: 'var(--adm-muted)' }}>
                    Belum ada laporan pengaduan.
                  </td>
                </tr>
              )}
              {filtered.map((row) => (
                <tr key={row.id}>
                  <td>
                    <b style={{ color: 'var(--adm-navy)', fontFamily: 'ui-monospace, monospace', fontSize: 12.5 }}>
                      {row.reference}
                    </b>
                  </td>
                  <td>{formatDateTime(row.created_at)}</td>
                  <td>
                    <b style={{ color: 'var(--adm-navy)' }}>
                      {row.confidentiality === 'anonim' ? 'Anonim' : row.reporter_name || '(tanpa nama)'}
                    </b>
                    <div style={{ color: 'var(--adm-muted)', fontSize: 12 }}>
                      {RELATION_LABELS[row.reporter_relation] || row.reporter_relation}
                    </div>
                  </td>
                  <td>{row.category}</td>
                  <td>
                    <span className={`adm-badge ${STATUS_CLASS[row.status] || 'info'}`}>
                      {STATUS_LABELS[row.status] || row.status}
                    </span>
                  </td>
                  <td>
                    <div className="adm-row-actions">
                      <button className="adm-btn ghost sm" type="button" onClick={() => openDetail(row)}>
                        Detail
                      </button>
                      <button className="adm-btn danger sm" type="button" onClick={() => remove(row)}>
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {active && (
        <div className="adm-modal-bg" onClick={(e) => e.target === e.currentTarget && setActive(null)}>
          <div className="adm-modal">
            <div className="adm-modal-head">
              <h2>Detail Laporan {active.reference}</h2>
              <button className="adm-x" type="button" aria-label="Tutup" onClick={() => setActive(null)}>
                ×
              </button>
            </div>

            <div className="adm-modal-body">
              {detailError && <div className="adm-alert error">{detailError}</div>}
              {detailMessage && <div className="adm-alert ok">{detailMessage}</div>}

              <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', marginBottom: 18 }}>
                <span className={`adm-badge ${STATUS_CLASS[active.status] || 'info'}`}>
                  {STATUS_LABELS[active.status] || active.status}
                </span>
                <span style={{ color: 'var(--adm-muted)', fontSize: 12.5 }}>
                  Diterima {formatDateTime(active.created_at)}
                </span>
              </div>

              <div className="adm-group-title" style={{ marginTop: 0 }}>
                Data Pengadu
              </div>
              <div className="adm-detail-grid">
                <div className="adm-detail-item">
                  <small>Preferensi Kerahasiaan</small>
                  <div>{active.confidentiality === 'anonim' ? 'Anonim' : 'Rahasia (identitas dilindungi)'}</div>
                </div>
                <div className="adm-detail-item">
                  <small>Hubungan dengan Perusahaan</small>
                  <div>{RELATION_LABELS[active.reporter_relation] || active.reporter_relation}</div>
                </div>
                <div className="adm-detail-item">
                  <small>Nama Lengkap</small>
                  <div>{active.reporter_name || 'Tidak dicantumkan'}</div>
                </div>
                <div className="adm-detail-item">
                  <small>Perusahaan / Unit Kerja</small>
                  <div>{active.reporter_company || '-'}</div>
                </div>
                <div className="adm-detail-item">
                  <small>Email</small>
                  <div>{active.reporter_email || '-'}</div>
                </div>
                <div className="adm-detail-item">
                  <small>No. Telepon / WhatsApp</small>
                  <div>{active.reporter_phone || '-'}</div>
                </div>
              </div>

              <div className="adm-group-title">Detail Pengaduan</div>
              <div className="adm-detail-grid">
                <div className="adm-detail-item">
                  <small>Kategori Pengaduan</small>
                  <div>{active.category}</div>
                </div>
                <div className="adm-detail-item">
                  <small>Tanggal Kejadian</small>
                  <div>{formatDate(active.incident_date)}</div>
                </div>
                <div className="adm-detail-item">
                  <small>Lokasi Kejadian</small>
                  <div>{active.incident_location || '-'}</div>
                </div>
                <div className="adm-detail-item">
                  <small>Pihak yang Terlibat</small>
                  <div>{active.involved_parties || '-'}</div>
                </div>
                <div className="adm-detail-item adm-detail-full">
                  <small>Deskripsi Kejadian</small>
                  <div className="adm-report-desc">{active.description}</div>
                </div>
                <div className="adm-detail-item adm-detail-full">
                  <small>Lampiran Bukti</small>
                  <div>
                    {active.attachment_path ? (
                      <a href={mediaUrl(active.attachment_path)} target="_blank" rel="noopener noreferrer">
                        Lihat lampiran
                      </a>
                    ) : (
                      '-'
                    )}
                  </div>
                </div>
              </div>

              <div className="adm-group-title">Tindak Lanjut</div>
              <div className="adm-grid2">
                <div className="adm-field">
                  <label>Status Laporan</label>
                  <select value={draftStatus} onChange={(e) => setDraftStatus(e.target.value as SpeakUpReport['status'])}>
                    <option value="baru">Baru</option>
                    <option value="diproses">Diproses</option>
                    <option value="selesai">Selesai</option>
                  </select>
                </div>
                <div className="adm-field">
                  <label>Catatan Internal</label>
                  <textarea
                    value={draftNote}
                    onChange={(e) => setDraftNote(e.target.value)}
                    placeholder="Catatan penanganan laporan (tidak tampil ke pelapor)"
                  />
                </div>
              </div>
            </div>

            <div className="adm-modal-foot" style={{ justifyContent: 'space-between' }}>
              <button className="adm-btn danger" type="button" onClick={() => remove(active)}>
                Hapus Laporan
              </button>
              <div style={{ display: 'flex', gap: 10 }}>
                <button className="adm-btn ghost" type="button" onClick={() => setActive(null)}>
                  Tutup
                </button>
                <button className="adm-btn" type="button" disabled={saving} onClick={saveDetail}>
                  {saving ? 'Menyimpan…' : 'Simpan Tindak Lanjut'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
