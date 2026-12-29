import { useCallback, useEffect, useMemo, useState } from 'react'
import { api } from '../../api/client'
import { RESOURCES } from '../../admin/resources'
import type { AuditLog } from '../../types'

const ACTION_META: Record<string, { label: string; cls: string }> = {
  login: { label: 'Login', cls: 'on' },
  login_failed: { label: 'Login Gagal', cls: 'off' },
  logout: { label: 'Logout', cls: 'info' },
  create: { label: 'Tambah', cls: 'info' },
  update: { label: 'Ubah', cls: 'warn' },
  delete: { label: 'Hapus', cls: 'off' },
}

const EXTRA_RESOURCE_LABELS: Record<string, string> = {
  auth: 'Autentikasi',
  settings: 'Pengaturan Situs',
  'page-sections': 'Kelola Section',
  'speak-up-reports': 'Laporan Speak Up',
  users: 'Kelola User',
  profile: 'Profil Saya',
}

const resourceLabel = (slug?: string | null) => {
  if (!slug) return '—'
  return RESOURCES.find((r) => r.slug === slug)?.label || EXTRA_RESOURCE_LABELS[slug] || slug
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

export default function AuditTrailPage() {
  const [logs, setLogs] = useState<AuditLog[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [action, setAction] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const { data } = await api.get<AuditLog[]>('/admin/audit-logs')
      setLogs(data)
    } catch {
      setError('Gagal memuat audit trail.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return logs.filter((log) => {
      if (action && log.action !== action) return false
      if (!q) return true
      const haystack = [
        log.user_name,
        log.description,
        log.resource,
        resourceLabel(log.resource),
        log.ip_address,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [logs, query, action])

  return (
    <>
      <div className="adm-top">
        <div>
          <h1>Audit Trail</h1>
          <small>Log login dan aktivitas CRUD pengguna</small>
        </div>
        <button className="adm-btn ghost" type="button" onClick={load}>
          Muat Ulang
        </button>
      </div>

      <div className="adm-content">
        {error && <div className="adm-alert error">{error}</div>}

        <div className="adm-toolbar">
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <input
              type="text"
              placeholder="Cari user, aktivitas, modul, IP…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{ padding: '9px 12px', border: '1px solid var(--adm-line)', borderRadius: 9, minWidth: 240, fontSize: 13.5 }}
            />
            <select
              value={action}
              onChange={(e) => setAction(e.target.value)}
              style={{ padding: '9px 12px', border: '1px solid var(--adm-line)', borderRadius: 9, fontSize: 13.5, background: '#fff', color: 'var(--adm-navy)' }}
            >
              <option value="">Semua Aksi</option>
              <option value="login">Login</option>
              <option value="login_failed">Login Gagal</option>
              <option value="logout">Logout</option>
              <option value="create">Tambah</option>
              <option value="update">Ubah</option>
              <option value="delete">Hapus</option>
            </select>
          </div>
          <small style={{ color: 'var(--adm-muted)' }}>
            Menampilkan {filtered.length} dari {logs.length}
          </small>
        </div>

        <div className="adm-table-wrap" style={{ overflowX: 'auto' }}>
          <table className="adm-table">
            <thead>
              <tr>
                <th style={{ width: 160 }}>Waktu</th>
                <th style={{ width: 160 }}>User</th>
                <th style={{ width: 110 }}>Aksi</th>
                <th style={{ width: 160 }}>Modul</th>
                <th>Keterangan</th>
                <th style={{ width: 130 }}>IP</th>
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
                    Belum ada aktivitas tercatat.
                  </td>
                </tr>
              )}
              {filtered.map((log) => {
                const meta = ACTION_META[log.action] || { label: log.action, cls: 'info' }
                return (
                  <tr key={log.id}>
                    <td style={{ whiteSpace: 'nowrap' }}>{formatDateTime(log.created_at)}</td>
                    <td>
                      <b style={{ color: 'var(--adm-navy)' }}>{log.user_name || '—'}</b>
                    </td>
                    <td>
                      <span className={`adm-badge ${meta.cls}`}>{meta.label}</span>
                    </td>
                    <td>{resourceLabel(log.resource)}</td>
                    <td style={{ lineHeight: 1.5 }}>{log.description || '-'}</td>
                    <td style={{ whiteSpace: 'nowrap', fontFamily: 'ui-monospace, monospace', fontSize: 12 }}>
                      {log.ip_address || '-'}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
