import { useCallback, useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { api } from '../../api/client'
import type { AdminUser } from '../../types'

interface UserFormState {
  name: string
  email: string
  role: 'administrator' | 'admin'
  password: string
  password_confirmation: string
}

const emptyForm: UserFormState = { name: '', email: '', role: 'admin', password: '', password_confirmation: '' }

const formatDate = (value?: string | null) => {
  if (!value) return '-'
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return value
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
}

export default function UsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([])
  const [meId, setMeId] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<AdminUser | null>(null)
  const [form, setForm] = useState<UserFormState>(emptyForm)
  const [formError, setFormError] = useState('')
  const [saving, setSaving] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const [usersRes, meRes] = await Promise.all([
        api.get<AdminUser[]>('/admin/users'),
        api.get<{ id: number }>('/me'),
      ])
      setUsers(usersRes.data)
      setMeId(meRes.data.id)
    } catch {
      setError('Gagal memuat daftar user.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const set = (key: keyof UserFormState, value: string) => setForm((f) => ({ ...f, [key]: value }))

  const openCreate = () => {
    setEditing(null)
    setForm(emptyForm)
    setFormError('')
    setModalOpen(true)
  }

  const openEdit = (user: AdminUser) => {
    setEditing(user)
    setForm({
      name: user.name,
      email: user.email,
      role: user.role || 'admin',
      password: '',
      password_confirmation: '',
    })
    setFormError('')
    setModalOpen(true)
  }

  const closeModal = () => {
    if (saving) return
    setModalOpen(false)
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setFormError('')

    if (!editing && !form.password) {
      setFormError('Kata sandi wajib diisi untuk user baru.')
      return
    }
    if (form.password && form.password.length < 8) {
      setFormError('Kata sandi minimal 8 karakter.')
      return
    }
    if (form.password !== form.password_confirmation) {
      setFormError('Konfirmasi kata sandi tidak sama.')
      return
    }

    setSaving(true)
    try {
      const payload: Record<string, string> = {
        name: form.name.trim(),
        email: form.email.trim(),
        role: form.role,
      }
      if (form.password) {
        payload.password = form.password
        payload.password_confirmation = form.password_confirmation
      }

      if (editing) {
        await api.put(`/admin/users/${editing.id}`, payload)
        setMessage('User berhasil diperbarui.')
      } else {
        await api.post('/admin/users', payload)
        setMessage('User berhasil ditambahkan.')
      }
      setModalOpen(false)
      load()
    } catch (err: any) {
      const res = err?.response?.data
      const errors = res?.errors as Record<string, string[]> | undefined
      setFormError(errors ? Object.values(errors).flat().join(' ') : res?.message || 'Gagal menyimpan user.')
    } finally {
      setSaving(false)
    }
  }

  const remove = async (user: AdminUser) => {
    if (!window.confirm(`Hapus user ${user.name} (${user.email})?`)) return
    setError('')
    setMessage('')
    try {
      await api.delete(`/admin/users/${user.id}`)
      setMessage('User berhasil dihapus.')
      load()
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Gagal menghapus user.')
    }
  }

  return (
    <>
      <div className="adm-top">
        <div>
          <h1>Kelola User</h1>
          <small>{users.length} user admin</small>
        </div>
        <button className="adm-btn" type="button" onClick={openCreate}>
          + Tambah User
        </button>
      </div>

      <div className="adm-content">
        {error && <div className="adm-alert error">{error}</div>}
        {message && <div className="adm-alert ok">{message}</div>}

        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead>
              <tr>
                <th>Nama</th>
                <th style={{ width: 140 }}>Role</th>
                <th>Email</th>
                <th style={{ width: 160 }}>Dibuat</th>
                <th style={{ width: 150 }}></th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', padding: 28, color: 'var(--adm-muted)' }}>
                    Memuat…
                  </td>
                </tr>
              )}
              {!loading && users.length === 0 && (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', padding: 28, color: 'var(--adm-muted)' }}>
                    Belum ada user.
                  </td>
                </tr>
              )}
              {users.map((user) => (
                <tr key={user.id}>
                  <td>
                    <b style={{ color: 'var(--adm-navy)' }}>{user.name}</b>
                    {meId === user.id && (
                      <span className="adm-badge info" style={{ marginLeft: 8 }}>
                        Anda
                      </span>
                    )}
                  </td>
                  <td>
                    <span className={`adm-badge ${user.role === 'administrator' ? 'off' : 'info'}`}>
                      {user.role === 'administrator' ? 'Administrator' : 'Admin'}
                    </span>
                  </td>
                  <td>{user.email}</td>
                  <td>{formatDate(user.created_at)}</td>
                  <td>
                    <div className="adm-row-actions">
                      <button className="adm-btn ghost sm" type="button" onClick={() => openEdit(user)}>
                        Ubah
                      </button>
                      <button
                        className="adm-btn danger sm"
                        type="button"
                        disabled={meId === user.id}
                        title={meId === user.id ? 'Tidak dapat menghapus akun sendiri' : 'Hapus user'}
                        onClick={() => remove(user)}
                      >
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

      {modalOpen && (
        <div className="adm-modal-bg" onClick={(e) => e.target === e.currentTarget && closeModal()}>
          <div className="adm-modal" style={{ width: 'min(600px, 100%)' }}>
            <div className="adm-modal-head">
              <h2>{editing ? 'Ubah User' : 'Tambah User'}</h2>
              <button className="adm-x" type="button" onClick={closeModal} aria-label="Tutup">
                ×
              </button>
            </div>
            <form className="adm-user-form" onSubmit={submit}>
              <div className="adm-modal-body">
                {formError && <div className="adm-alert error">{formError}</div>}
                <div className="adm-form">
                  <div className="adm-grid2">
                    <div className="adm-field">
                      <label htmlFor="userName">Nama Lengkap *</label>
                      <input
                        id="userName"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => set('name', e.target.value)}
                      />
                    </div>
                    <div className="adm-field">
                      <label htmlFor="userEmail">Email *</label>
                      <input
                        id="userEmail"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => set('email', e.target.value)}
                      />
                    </div>
                    <div className="adm-field">
                      <label htmlFor="userRole">Role *</label>
                      <select
                        id="userRole"
                        value={form.role}
                        disabled={!!editing && editing.id === meId}
                        onChange={(e) => set('role', e.target.value as UserFormState['role'])}
                      >
                        <option value="admin">Admin — kelola konten &amp; profil</option>
                        <option value="administrator">Administrator — akses penuh</option>
                      </select>
                      {!!editing && editing.id === meId && (
                        <div className="adm-help">Role akun sendiri tidak dapat diubah.</div>
                      )}
                    </div>
                    <div className="adm-field">
                      <label htmlFor="userPassword">{editing ? 'Kata Sandi Baru (opsional)' : 'Kata Sandi *'}</label>
                      <input
                        id="userPassword"
                        type="password"
                        minLength={editing ? undefined : 8}
                        required={!editing}
                        placeholder={editing ? 'Kosongkan jika tidak diganti' : 'Minimal 8 karakter'}
                        value={form.password}
                        onChange={(e) => set('password', e.target.value)}
                      />
                    </div>
                    <div className="adm-field">
                      <label htmlFor="userPasswordConfirm">Konfirmasi Kata Sandi</label>
                      <input
                        id="userPasswordConfirm"
                        type="password"
                        required={!editing || form.password.length > 0}
                        value={form.password_confirmation}
                        onChange={(e) => set('password_confirmation', e.target.value)}
                      />
                    </div>
                  </div>
                  {editing && (
                    <div className="adm-help" style={{ color: 'var(--adm-muted)', fontSize: 12 }}>
                      Terakhir diperbarui: {formatDate(editing.updated_at)}
                    </div>
                  )}
                </div>
              </div>
              <div className="adm-modal-foot">
                <button className="adm-btn ghost" type="button" onClick={closeModal}>
                  Batal
                </button>
                <button className="adm-btn" type="submit" disabled={saving}>
                  {saving ? 'Menyimpan…' : 'Simpan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
