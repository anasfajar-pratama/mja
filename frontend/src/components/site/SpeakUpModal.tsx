import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { api } from '../../api/client'
import type { SettingMap } from '../../types'
import Icon from '../common/Icon'

type Confidentiality = 'rahasia' | 'anonim'

interface FormState {
  confidentiality: Confidentiality
  reporter_name: string
  reporter_relation: string
  reporter_company: string
  reporter_email: string
  reporter_phone: string
  category: string
  incident_date: string
  incident_location: string
  involved_parties: string
  description: string
  statement: boolean
}

const initialForm = (): FormState => ({
  confidentiality: 'rahasia',
  reporter_name: '',
  reporter_relation: '',
  reporter_company: '',
  reporter_email: '',
  reporter_phone: '',
  category: '',
  incident_date: '',
  incident_location: '',
  involved_parties: '',
  description: '',
  statement: false,
})

const RELATION_OPTIONS = [
  { value: 'karyawan', label: 'Karyawan PT. Magali Jaya Abadi' },
  { value: 'mitra', label: 'Mitra Bisnis / Vendor' },
  { value: 'pelanggan', label: 'Pelanggan' },
  { value: 'masyarakat', label: 'Masyarakat Umum' },
  { value: 'lainnya', label: 'Lainnya' },
]

const CATEGORY_OPTIONS = [
  'Penipuan & Korupsi',
  'Penyalahgunaan Wewenang',
  'Pelecehan & Diskriminasi',
  'Pelanggaran K3',
  'Pelanggaran Lingkungan',
  'Pelanggaran Hukum & Kepatuhan',
  'Lainnya',
]

const MAX_FILE_SIZE = 5 * 1024 * 1024

export default function SpeakUpModal({ settings, onClose }: { settings: SettingMap; onClose: () => void }) {
  const [form, setForm] = useState<FormState>(initialForm)
  const [file, setFile] = useState<File | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<{ reference: string; message: string } | null>(null)
  const firstFieldRef = useRef<HTMLSelectElement>(null)
  const today = new Date().toISOString().slice(0, 10)
  const brand = settings['brand.name'] || 'PT. Magali Jaya Abadi'

  useEffect(() => {
    document.body.classList.add('modal-open')
    firstFieldRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !submitting) onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('modal-open')
      document.removeEventListener('keydown', onKey)
    }
  }, [onClose, submitting])

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }))
  }

  const close = () => {
    if (submitting) return
    onClose()
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')

    if (!form.statement) {
      setError('Anda harus menyetujui pernyataan kebenaran laporan.')
      return
    }
    if (file && file.size > MAX_FILE_SIZE) {
      setError('Ukuran lampiran maksimal 5 MB.')
      return
    }

    setSubmitting(true)
    try {
      const fd = new FormData()
      fd.append('confidentiality', form.confidentiality)
      if (form.confidentiality === 'rahasia') {
        fd.append('reporter_name', form.reporter_name.trim())
        fd.append('reporter_email', form.reporter_email.trim())
        fd.append('reporter_phone', form.reporter_phone.trim())
        if (form.reporter_company.trim()) fd.append('reporter_company', form.reporter_company.trim())
      }
      fd.append('reporter_relation', form.reporter_relation)
      fd.append('category', form.category)
      if (form.incident_date) fd.append('incident_date', form.incident_date)
      if (form.incident_location.trim()) fd.append('incident_location', form.incident_location.trim())
      if (form.involved_parties.trim()) fd.append('involved_parties', form.involved_parties.trim())
      fd.append('description', form.description.trim())
      fd.append('statement', form.statement ? '1' : '0')
      if (file) fd.append('attachment', file)

      const { data } = await api.post<{ message: string; reference: string }>('/speak-up', fd)
      setResult(data)
      setForm(initialForm())
      setFile(null)
    } catch (err: any) {
      const res = err?.response?.data
      const errors = res?.errors as Record<string, string[]> | undefined
      const firstError = errors ? Object.values(errors).flat()[0] : ''
      setError(firstError || res?.message || 'Gagal mengirim pengaduan. Periksa koneksi Anda lalu coba lagi.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div
      className="sp-modal-bg"
      role="dialog"
      aria-modal="true"
      aria-labelledby="spModalTitle"
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className="sp-modal">
        <div className="sp-modal-head">
          <div className="sp-modal-head-ic">
            <Icon name="i-shield" />
          </div>
          <div>
            <h2 id="spModalTitle">Sampaikan Pengaduan</h2>
            <small>{brand} · Speak Up</small>
          </div>
          <button type="button" className="sp-modal-close" aria-label="Tutup form pengaduan" onClick={close}>
            ×
          </button>
        </div>

        {result ? (
          <div className="sp-modal-body">
            <div className="sp-success">
              <div className="sp-success-ic">
                <Icon name="i-check" />
              </div>
              <h3>Laporan Terkirim</h3>
              <p>{result.message}</p>
              <div className="sp-ref-box">
                <small>Nomor Referensi</small>
                <b>{result.reference}</b>
              </div>
              <p className="sp-success-note">
                Simpan nomor referensi ini untuk menanyakan perkembangan laporan Anda. Identitas pelapor dan isi
                laporan dijaga kerahasiaannya.
              </p>
              <button type="button" className="sp-submit" onClick={onClose}>
                Tutup
              </button>
            </div>
          </div>
        ) : (
          <form className="sp-modal-body" onSubmit={submit}>
            <div className="sp-notice">
              <Icon name="i-shield" />
              <p>
                Semua laporan ditangani secara rahasia. Anda dapat memilih mode <b>rahasia</b> atau <b>anonim</b>.
                Identitas pelapor hanya diketahui oleh tim penanganan laporan.
              </p>
            </div>

            {error && (
              <div className="sp-form-error" role="alert">
                {error}
              </div>
            )}

            <div className="sp-form-section-title">Data Pengadu</div>

            <div className="sp-field">
              <label htmlFor="spConfidentiality">Preferensi Kerahasiaan *</label>
              <select
                id="spConfidentiality"
                ref={firstFieldRef}
                value={form.confidentiality}
                onChange={(e) => set('confidentiality', e.target.value as Confidentiality)}
              >
                <option value="rahasia">Rahasia — identitas pelapor dilindungi</option>
                <option value="anonim">Anonim — tanpa mencantumkan data pribadi</option>
              </select>
            </div>

            {form.confidentiality === 'rahasia' ? (
              <>
                <div className="sp-form-row">
                  <div className="sp-field">
                    <label htmlFor="spName">Nama Lengkap *</label>
                    <input
                      id="spName"
                      type="text"
                      placeholder="Nama lengkap Anda"
                      required
                      value={form.reporter_name}
                      onChange={(e) => set('reporter_name', e.target.value)}
                    />
                  </div>
                  <div className="sp-field">
                    <label htmlFor="spRelation">Hubungan dengan Perusahaan *</label>
                    <select
                      id="spRelation"
                      required
                      value={form.reporter_relation}
                      onChange={(e) => set('reporter_relation', e.target.value)}
                    >
                      <option value="">— Pilih —</option>
                      {RELATION_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="sp-form-row">
                  <div className="sp-field">
                    <label htmlFor="spEmail">Alamat Email *</label>
                    <input
                      id="spEmail"
                      type="email"
                      placeholder="nama@email.com"
                      required
                      value={form.reporter_email}
                      onChange={(e) => set('reporter_email', e.target.value)}
                    />
                  </div>
                  <div className="sp-field">
                    <label htmlFor="spPhone">No. Telepon / WhatsApp *</label>
                    <input
                      id="spPhone"
                      type="tel"
                      placeholder="Contoh: 08123456789"
                      required
                      value={form.reporter_phone}
                      onChange={(e) => set('reporter_phone', e.target.value)}
                    />
                  </div>
                </div>
                <div className="sp-field">
                  <label htmlFor="spCompany">Perusahaan / Unit Kerja (opsional)</label>
                  <input
                    id="spCompany"
                    type="text"
                    placeholder="Nama perusahaan, instansi, atau unit kerja"
                    value={form.reporter_company}
                    onChange={(e) => set('reporter_company', e.target.value)}
                  />
                </div>
              </>
            ) : (
              <div className="sp-field">
                <label htmlFor="spRelation">Hubungan dengan Perusahaan *</label>
                <select
                  id="spRelation"
                  required
                  value={form.reporter_relation}
                  onChange={(e) => set('reporter_relation', e.target.value)}
                >
                  <option value="">— Pilih —</option>
                  {RELATION_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
                <small className="sp-field-help">
                  Mode anonim aktif — nama, email, dan nomor kontak tidak diperlukan.
                </small>
              </div>
            )}

            <div className="sp-form-section-title">Detail Pengaduan</div>

            <div className="sp-form-row">
              <div className="sp-field">
                <label htmlFor="spCategory">Kategori Pengaduan *</label>
                <select
                  id="spCategory"
                  required
                  value={form.category}
                  onChange={(e) => set('category', e.target.value)}
                >
                  <option value="">— Pilih —</option>
                  {CATEGORY_OPTIONS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sp-field">
                <label htmlFor="spDate">Tanggal Kejadian</label>
                <input
                  id="spDate"
                  type="date"
                  max={today}
                  value={form.incident_date}
                  onChange={(e) => set('incident_date', e.target.value)}
                />
              </div>
            </div>

            <div className="sp-form-row">
              <div className="sp-field">
                <label htmlFor="spLocation">Lokasi Kejadian</label>
                <input
                  id="spLocation"
                  type="text"
                  placeholder="Kantor / proyek / site"
                  value={form.incident_location}
                  onChange={(e) => set('incident_location', e.target.value)}
                />
              </div>
              <div className="sp-field">
                <label htmlFor="spInvolved">Pihak yang Terlibat</label>
                <input
                  id="spInvolved"
                  type="text"
                  placeholder="Nama / jabatan yang diduga terlibat"
                  value={form.involved_parties}
                  onChange={(e) => set('involved_parties', e.target.value)}
                />
              </div>
            </div>

            <div className="sp-field">
              <label htmlFor="spDesc">Deskripsi Kejadian *</label>
              <textarea
                id="spDesc"
                rows={4}
                minLength={20}
                required
                placeholder="Jelaskan kronologi, waktu, tempat, dan bukti pendukung sejelas mungkin..."
                value={form.description}
                onChange={(e) => set('description', e.target.value)}
              />
            </div>

            <div className="sp-field">
              <label htmlFor="spFile">Lampiran Bukti (opsional)</label>
              <input
                id="spFile"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
              />
              <small className="sp-field-help">
                PDF, JPG, PNG, DOC, atau DOCX · maksimal 5 MB
                {file ? ` · Dipilih: ${file.name}` : ''}
              </small>
            </div>

            <label className="sp-check">
              <input
                type="checkbox"
                required
                checked={form.statement}
                onChange={(e) => set('statement', e.target.checked)}
              />
              <span>
                Saya menyatakan laporan ini disampaikan dengan iktikad baik dan berdasarkan informasi yang saya
                yakini benar. *
              </span>
            </label>

            <button type="submit" className="sp-submit" disabled={submitting}>
              <Icon name="i-shield" /> {submitting ? 'Mengirim…' : 'Kirim Pengaduan'}
            </button>
            <p className="sp-submit-note">Laporan Anda akan ditindaklanjuti secara rahasia oleh tim yang berwenang.</p>
          </form>
        )}
      </div>
    </div>
  )
}
