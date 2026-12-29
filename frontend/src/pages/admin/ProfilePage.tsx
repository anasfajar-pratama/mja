import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '../../api/client'
import { mediaUrl } from '../../lib/media'
import type { AdminUser } from '../../types'

interface ProfileForm {
  name: string
  email: string
  avatar_path: string
  current_password: string
  password: string
  password_confirmation: string
}

const emptyForm: ProfileForm = {
  name: '',
  email: '',
  avatar_path: '',
  current_password: '',
  password: '',
  password_confirmation: '',
}

export default function ProfilePage() {
  const queryClient = useQueryClient()
  const { data: me, isLoading } = useQuery<AdminUser>({
    queryKey: ['me'],
    queryFn: async () => (await api.get<AdminUser>('/me')).data,
  })

  const [form, setForm] = useState<ProfileForm>(emptyForm)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    if (!me) return
    setForm({
      name: me.name,
      email: me.email,
      avatar_path: me.avatar_path || '',
      current_password: '',
      password: '',
      password_confirmation: '',
    })
  }, [me])

  const set = (key: keyof ProfileForm, value: string) => setForm((f) => ({ ...f, [key]: value }))

  const initials =
    (form.name || me?.name || 'A')
      .split(/\s+/)
      .map((word) => word[0])
      .slice(0, 2)
      .join('')
      .toUpperCase() || 'A'

  const uploadAvatar = async (file?: File) => {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError('File foto harus berupa gambar.')
      return
    }
    setError('')
    setMessage('')
    setUploading(true)
    try {
      const fd = new FormData()
      fd.append('file', file)
      const { data } = await api.post<{ path: string }>('/admin/uploads', fd)
      set('avatar_path', data.path)
      setMessage('Foto profil berhasil diunggah. Klik Simpan Perubahan untuk menyimpan.')
    } catch {
      setError('Gagal mengunggah foto profil.')
    } finally {
      setUploading(false)
    }
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setMessage('')

    if (form.password) {
      if (!form.current_password) {
        setError('Kata sandi saat ini wajib diisi untuk mengganti kata sandi.')
        return
      }
      if (form.password.length < 8) {
        setError('Kata sandi baru minimal 8 karakter.')
        return
      }
      if (form.password !== form.password_confirmation) {
        setError('Konfirmasi kata sandi baru tidak sama.')
        return
      }
    }

    setSaving(true)
    try {
      const payload: Record<string, string | null> = {
        name: form.name.trim(),
        email: form.email.trim(),
        avatar_path: form.avatar_path || null,
      }
      if (form.password) {
        payload.current_password = form.current_password
        payload.password = form.password
        payload.password_confirmation = form.password_confirmation
      }

      const { data } = await api.put<AdminUser>('/profile', payload)
      queryClient.setQueryData(['me'], data)
      setForm({
        name: data.name,
        email: data.email,
        avatar_path: data.avatar_path || '',
        current_password: '',
        password: '',
        password_confirmation: '',
      })
      setMessage('Profil berhasil diperbarui.')
    } catch (err: any) {
      const res = err?.response?.data
      const errors = res?.errors as Record<string, string[]> | undefined
      setError(errors ? Object.values(errors).flat().join(' ') : res?.message || 'Gagal menyimpan profil.')
    } finally {
      setSaving(false)
    }
  }

  if (isLoading) return <div className="adm-content">Memuat…</div>

  return (
    <>
      <div className="adm-top">
        <div>
          <h1>Profil Saya</h1>
          <small>Kelola informasi akun, foto profil, dan kata sandi Anda</small>
        </div>
      </div>

      <div className="adm-content">
        {error && <div className="adm-alert error">{error}</div>}
        {message && <div className="adm-alert ok">{message}</div>}

        <form className="adm-card" onSubmit={submit}>
          <div className="profile-head">
            <div className="profile-avatar">
              {form.avatar_path ? <img src={mediaUrl(form.avatar_path)} alt="Foto profil" /> : <span>{initials}</span>}
            </div>
            <div className="profile-avatar-actions">
              <b>Foto Profil</b>
              <small>Format JPG, PNG, atau WEBP. Disarankan gambar persegi agar tampil rapi.</small>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
                <label className="adm-btn ghost sm" style={{ cursor: uploading ? 'not-allowed' : 'pointer' }}>
                  {uploading ? 'Mengunggah…' : 'Unggah Foto'}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    style={{ display: 'none' }}
                    disabled={uploading}
                    onChange={(e) => uploadAvatar(e.target.files?.[0])}
                  />
                </label>
                {form.avatar_path && (
                  <button type="button" className="adm-btn danger sm" onClick={() => set('avatar_path', '')}>
                    Hapus Foto
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="adm-group-title">Informasi Akun</div>
          <div className="adm-grid2">
            <div className="adm-field">
              <label htmlFor="profileName">Nama Lengkap *</label>
              <input
                id="profileName"
                type="text"
                required
                value={form.name}
                onChange={(e) => set('name', e.target.value)}
              />
            </div>
            <div className="adm-field">
              <label htmlFor="profileEmail">Email *</label>
              <input
                id="profileEmail"
                type="email"
                required
                value={form.email}
                onChange={(e) => set('email', e.target.value)}
              />
            </div>
            <div className="adm-field">
              <label>Role</label>
              <div className="profile-role">
                <span className={`adm-badge ${me?.role === 'administrator' ? 'off' : 'info'}`}>
                  {me?.role === 'administrator' ? 'Administrator' : 'Admin'}
                </span>
                <small>Role hanya dapat diubah oleh Administrator melalui Kelola User.</small>
              </div>
            </div>
          </div>

          <div className="adm-group-title">Ganti Kata Sandi</div>
          <p className="profile-hint">Kosongkan bagian ini jika tidak ingin mengganti kata sandi.</p>
          <div className="adm-grid2">
            <div className="adm-field">
              <label htmlFor="profileCurrentPassword">Kata Sandi Saat Ini</label>
              <input
                id="profileCurrentPassword"
                type="password"
                autoComplete="current-password"
                value={form.current_password}
                onChange={(e) => set('current_password', e.target.value)}
              />
            </div>
            <div className="adm-field">
              <label htmlFor="profilePassword">Kata Sandi Baru</label>
              <input
                id="profilePassword"
                type="password"
                minLength={8}
                autoComplete="new-password"
                placeholder="Minimal 8 karakter"
                value={form.password}
                onChange={(e) => set('password', e.target.value)}
              />
            </div>
            <div className="adm-field">
              <label htmlFor="profilePasswordConfirm">Konfirmasi Kata Sandi Baru</label>
              <input
                id="profilePasswordConfirm"
                type="password"
                autoComplete="new-password"
                value={form.password_confirmation}
                onChange={(e) => set('password_confirmation', e.target.value)}
              />
            </div>
          </div>

          <div className="profile-actions">
            <button className="adm-btn" type="submit" disabled={saving || uploading}>
              {saving ? 'Menyimpan…' : 'Simpan Perubahan'}
            </button>
          </div>
        </form>
      </div>
    </>
  )
}
