import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { RESOURCES } from '../../admin/resources'
import { api, clearToken } from '../../api/client'
import { mediaUrl } from '../../lib/media'
import type { AdminUser } from '../../types'

export default function AdminLayout() {
  const navigate = useNavigate()
  const { data: me } = useQuery<AdminUser>({
    queryKey: ['me'],
    queryFn: async () => (await api.get<AdminUser>('/me')).data,
  })

  const isAdministrator = me?.role === 'administrator'
  const initials =
    me?.name
      ?.split(/\s+/)
      .map((word) => word[0])
      .slice(0, 2)
      .join('')
      .toUpperCase() || 'A'

  const logout = async () => {
    try {
      await api.post('/logout')
    } catch {
      /* ignore */
    }
    clearToken()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="adm adm-shell">
      <aside className="adm-side">
        <div className="adm-side-brand">
          <img src="/storage/media/img01.webp" alt="Logo" />
          <span>
            MJA CMS
            <br />
            <small style={{ color: '#8fA7c3', fontSize: 10 }}>Admin Panel</small>
          </span>
        </div>
        <nav className="adm-nav">
          <NavLink to="/admin" end>
            Dashboard
          </NavLink>
          <div className="adm-nav-group">Konten</div>
          {RESOURCES.map((r) => (
            <NavLink key={r.slug} to={`/admin/${r.slug}`}>
              {r.label}
            </NavLink>
          ))}
          <div className="adm-nav-group">Laporan</div>
          <NavLink to="/admin/speak-up-reports">Laporan Speak Up</NavLink>
          <div className="adm-nav-group">Akun</div>
          <NavLink to="/admin/profile">Profil Saya</NavLink>
          {isAdministrator && (
            <>
              <div className="adm-nav-group">Sistem</div>
              <NavLink to="/admin/users">Kelola User</NavLink>
              <NavLink to="/admin/audit-logs">Audit Trail</NavLink>
            </>
          )}
          <div className="adm-nav-group">Pengaturan</div>
          <NavLink to="/admin/sections">Kelola Section</NavLink>
          <NavLink to="/admin/settings">Pengaturan Situs</NavLink>
        </nav>
        <div style={{ padding: '14px 12px 0', marginTop: 16, borderTop: '1px solid rgba(255,255,255,.1)', display: 'grid', gap: 8 }}>
          {me && (
            <Link to="/admin/profile" className="adm-side-profile">
              {me.avatar_path ? (
                <img className="adm-side-avatar-img" src={mediaUrl(me.avatar_path)} alt="" />
              ) : (
                <span className="adm-side-avatar">{initials}</span>
              )}
              <span className="adm-side-profile-txt">
                <b>{me.name}</b>
                <small>{isAdministrator ? 'Administrator' : 'Admin'}</small>
              </span>
            </Link>
          )}
          <a className="adm-btn ghost sm" href="/" target="_blank" rel="noopener noreferrer" style={{ justifyContent: 'center' }}>
            Lihat Situs
          </a>
          <button className="adm-btn danger sm" type="button" onClick={logout} style={{ justifyContent: 'center' }}>
            Keluar
          </button>
        </div>
      </aside>
      <div className="adm-main">
        <Outlet />
      </div>
    </div>
  )
}
