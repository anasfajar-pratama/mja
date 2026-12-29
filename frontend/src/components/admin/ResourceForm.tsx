import { useEffect, useState } from 'react'
import { api } from '../../api/client'
import { mediaUrl, youTubeEmbedUrl } from '../../lib/media'
import { findResource, type FieldDef, type ResourceDef } from '../../admin/resources'

type EditorValue = string | number | boolean
type EditorState = Record<string, EditorValue>
type Option = { value: string; label: string }

const isList = (f: FieldDef) => f.type === 'list'
const isJson = (f: FieldDef) => f.type === 'json'

const formatDateTime = (value: unknown): string => {
  if (!value) return ''
  const date = new Date(String(value))
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function buildEditor(resource: ResourceDef, record: Record<string, unknown> | null): EditorState {
  const state: EditorState = {}
  for (const f of resource.fields) {
    const raw = record ? record[f.name] : undefined
    if (f.type === 'checkbox') state[f.name] = Boolean(raw ?? true)
    else if (f.type === 'number') state[f.name] = raw == null ? '' : Number(raw)
    else if (isList(f)) state[f.name] = Array.isArray(raw) ? (raw as string[]).join('\n') : ''
    else if (isJson(f)) state[f.name] = JSON.stringify(raw ?? [], null, 2)
    else state[f.name] = (raw as string) ?? ''
  }
  return state
}

function toPayload(resource: ResourceDef, editor: EditorState): Record<string, unknown> {
  const payload: Record<string, unknown> = {}
  for (const f of resource.fields) {
    const value = editor[f.name]
    if (f.type === 'checkbox') payload[f.name] = Boolean(value)
    else if (f.type === 'number') payload[f.name] = value === '' || value == null ? null : Number(value)
    else if (isList(f)) payload[f.name] = String(value).split('\n').map((s) => s.trim()).filter(Boolean)
    else if (isJson(f)) payload[f.name] = JSON.parse(String(value || '[]'))
    else payload[f.name] = value === '' ? null : String(value)
  }
  return payload
}

function Field({
  field,
  value,
  options,
  onChange,
}: {
  field: FieldDef
  value: EditorValue
  options?: Option[]
  onChange: (v: EditorValue) => void
}) {
  const { type } = field

  if (type === 'checkbox') {
    return (
      <div className="adm-field">
        <div className="adm-check">
          <input id={`f-${field.name}`} type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} />
          <label htmlFor={`f-${field.name}`}>{field.label}</label>
        </div>
        {field.help && <div className="adm-help">{field.help}</div>}
      </div>
    )
  }

  if (type === 'select') {
    const loading = Boolean(field.optionsFrom) && options === undefined
    const list = options ?? []
    const current = String(value ?? '')
    const keepCurrent = current !== '' && !list.some((o) => o.value === current)

    return (
      <div className="adm-field">
        <label>{field.label}</label>
        <select value={current} disabled={loading} onChange={(e) => onChange(e.target.value)}>
          <option value="">{loading ? 'Memuat…' : '— pilih —'}</option>
          {keepCurrent && <option value={current}>{current}</option>}
          {list.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        {field.help && <div className="adm-help">{field.help}</div>}
      </div>
    )
  }

  if (type === 'image') {
    return (
      <div className="adm-field">
        <label>{field.label}</label>
        <div className="adm-image-field">
          {value ? <img src={mediaUrl(String(value))} alt="" /> : <div style={{ width: 120, height: 84, borderRadius: 10, border: '1px dashed var(--adm-line)' }} />}
          <div className="adm-image-inputs">
            <input
              type="file"
              accept="image/*"
              onChange={async (e) => {
                const file = e.target.files?.[0]
                if (!file) return
                const fd = new FormData()
                fd.append('file', file)
                const { data } = await api.post<{ path: string }>('/admin/uploads', fd)
                onChange(data.path)
              }}
            />
            <input
              type="text"
              style={{ marginTop: 8 }}
              placeholder="atau tempel path gambar, mis. media/img01.webp"
              value={String(value ?? '')}
              onChange={(e) => onChange(e.target.value)}
            />
          </div>
        </div>
        {field.help && <div className="adm-help">{field.help}</div>}
      </div>
    )
  }

  if (type === 'video') {
    const src = String(value ?? '')
    const preview = src ? mediaUrl(src) : ''
    const ytEmbed = youTubeEmbedUrl(src)

    return (
      <div className="adm-field">
        <label>{field.label}</label>
        <div className="adm-image-field">
          {ytEmbed ? (
            <iframe
              className="adm-video-preview adm-video-iframe"
              src={ytEmbed}
              title="Preview video YouTube"
              allow="autoplay; encrypted-media"
            />
          ) : preview ? (
            <video className="adm-video-preview" src={preview} muted loop playsInline controls />
          ) : (
            <div className="adm-video-empty" />
          )}
          <div className="adm-image-inputs">
            <input
              type="file"
              accept="video/mp4,video/webm,video/quicktime"
              onChange={async (e) => {
                const file = e.target.files?.[0]
                if (!file) return
                const fd = new FormData()
                fd.append('file', file)
                const { data } = await api.post<{ path: string }>('/admin/uploads', fd)
                onChange(data.path)
              }}
            />
            <input
              type="text"
              style={{ marginTop: 8 }}
              placeholder="atau tempel URL/path video, mis. media/hero.mp4 atau URL YouTube"
              value={src}
              onChange={(e) => onChange(e.target.value)}
            />
          </div>
        </div>
        {field.help && <div className="adm-help">{field.help}</div>}
      </div>
    )
  }

  if (type === 'textarea' || isList(field) || isJson(field)) {
    return (
      <div className="adm-field">
        <label>{field.label}</label>
        <textarea
          value={String(value ?? '')}
          style={isJson(field) ? { fontFamily: 'ui-monospace, monospace', fontSize: 12.5, minHeight: 140 } : undefined}
          onChange={(e) => onChange(e.target.value)}
        />
        {field.help && <div className="adm-help">{field.help}</div>}
      </div>
    )
  }

  return (
    <div className="adm-field">
      <label>{field.label}</label>
      <input type={type === 'number' ? 'number' : 'text'} value={String(value ?? '')} onChange={(e) => onChange(e.target.value)} />
      {field.help && <div className="adm-help">{field.help}</div>}
    </div>
  )
}

export default function ResourceForm({
  resource,
  record,
  onSaved,
  onCancel,
}: {
  resource: ResourceDef
  record: Record<string, unknown> | null
  onSaved: () => void
  onCancel: () => void
}) {
  const [editor, setEditor] = useState<EditorState>(() => buildEditor(resource, record))
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [options, setOptions] = useState<Record<string, Option[]>>({})

  useEffect(() => {
    const slugs = Array.from(
      new Set(resource.fields.map((f) => f.optionsFrom).filter((s): s is string => Boolean(s))),
    )
    if (slugs.length === 0) return

    let active = true

    const load = async () => {
      const loadedRows: Record<string, Record<string, unknown>[]> = {}

      await Promise.all(
        slugs.map(async (slug) => {
          try {
            const { data } = await api.get<Record<string, unknown>[]>(`/admin/${slug}`)
            loadedRows[slug] = data
          } catch {
            loadedRows[slug] = []
          }
        }),
      )

      if (!active) return

      setOptions(() => {
        const map: Record<string, Option[]> = {}

        for (const f of resource.fields) {
          if (!f.optionsFrom) continue

          const sourceDef = findResource(f.optionsFrom)
          const labelKey = sourceDef?.titleField ?? 'name'
          const rows = loadedRows[f.optionsFrom] ?? []

          if (f.optionsValue) {
            const seen = new Map<string, string>()
            for (const row of rows) {
              const value = String(row[f.optionsValue] ?? '').trim()
              if (!value || seen.has(value)) continue
              const label = String(row[labelKey] ?? '').trim() || value
              seen.set(value, label)
            }
            map[f.name] = Array.from(seen.entries()).map(([value, label]) => ({ value, label }))
          } else {
            map[f.name] = Array.from(
              new Set(rows.map((row) => String(row[labelKey] ?? '').trim()).filter(Boolean)),
            ).map((v) => ({ value: v, label: v }))
          }
        }

        return map
      })
    }

    load()

    return () => {
      active = false
    }
  }, [resource])

  const set = (name: string, value: EditorValue) => setEditor((s) => ({ ...s, [name]: value }))

  const save = async () => {
    setError('')
    let payload: Record<string, unknown>
    try {
      payload = toPayload(resource, editor)
    } catch {
      setError('Format JSON tidak valid. Periksa kembali field statistik/highlights.')
      return
    }
    setSaving(true)
    try {
      if (record?.id) await api.put(`/admin/${resource.slug}/${record.id}`, payload)
      else await api.post(`/admin/${resource.slug}`, payload)
      onSaved()
    } catch (e: any) {
      const msg = e?.response?.data?.message || 'Gagal menyimpan data.'
      const errors = e?.response?.data?.errors
      setError(errors ? `${msg} (${Object.values(errors).flat().join(', ')})` : msg)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="adm-modal-bg" onClick={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="adm-modal">
        <div className="adm-modal-head">
          <h2>
            {record?.id ? 'Ubah' : 'Tambah'} {resource.singular}
          </h2>
          <button className="adm-x" type="button" onClick={onCancel} aria-label="Tutup">
            ×
          </button>
        </div>
        <div className="adm-modal-body">
          {error && <div className="adm-alert error">{error}</div>}
          <div className="adm-form">
            <div className="adm-grid2">
              {resource.fields.map((field) => {
                if (!record?.id && field.name === 'sort') return null
                return (
                  <div key={field.name} style={field.span && field.span > 1 ? { gridColumn: '1 / -1' } : undefined}>
                    <Field
                      field={field}
                      value={editor[field.name]}
                      options={field.optionsFrom ? options[field.name] : field.options}
                      onChange={(v) => set(field.name, v)}
                    />
                  </div>
                )
              })}
            </div>
          </div>

          {record?.id ? (
            <div className="adm-audit-meta">
              <div>
                <span>Dibuat oleh</span>
                <b>{String(record.created_by_name || 'Tidak tercatat')}</b>
                {record.created_at ? <small>{formatDateTime(record.created_at)}</small> : null}
              </div>
              <div>
                <span>Terakhir diupdate oleh</span>
                <b>{String(record.updated_by_name || 'Tidak tercatat')}</b>
                {record.updated_at ? <small>{formatDateTime(record.updated_at)}</small> : null}
              </div>
            </div>
          ) : null}
        </div>
        <div className="adm-modal-foot">
          <button className="adm-btn ghost" type="button" onClick={onCancel}>
            Batal
          </button>
          <button className="adm-btn" type="button" disabled={saving} onClick={save}>
            {saving ? 'Menyimpan…' : 'Simpan'}
          </button>
        </div>
      </div>
    </div>
  )
}
