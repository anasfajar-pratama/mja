import { Navigate, Route, Routes } from 'react-router-dom'
import LandingPage from './pages/public/LandingPage'
import ServicesPage from './pages/public/ServicesPage'
import SpeakUpPage from './pages/public/SpeakUpPage'
import LoginPage from './pages/admin/LoginPage'
import AdminLayout from './pages/admin/AdminLayout'
import Dashboard from './pages/admin/Dashboard'
import ResourcePage from './pages/admin/ResourcePage'
import SettingsPage from './pages/admin/SettingsPage'
import SectionsPage from './pages/admin/SectionsPage'
import SpeakUpReportsPage from './pages/admin/SpeakUpReportsPage'
import UsersPage from './pages/admin/UsersPage'
import AuditTrailPage from './pages/admin/AuditTrailPage'
import ProfilePage from './pages/admin/ProfilePage'
import RequireAuth from './components/admin/RequireAuth'
import RequireAdministrator from './components/admin/RequireAdministrator'
import { RESOURCES } from './admin/resources'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/layanan" element={<ServicesPage />} />
      <Route path="/layanan/:slug" element={<ServicesPage />} />
      <Route path="/speak-up" element={<SpeakUpPage />} />
      <Route path="/admin/login" element={<LoginPage />} />
      <Route
        path="/admin"
        element={
          <RequireAuth>
            <AdminLayout />
          </RequireAuth>
        }
      >
        <Route index element={<Dashboard />} />
        {RESOURCES.map((resource) => (
          <Route key={resource.slug} path={resource.slug} element={<ResourcePage resource={resource} />} />
        ))}
        <Route path="speak-up-reports" element={<SpeakUpReportsPage />} />
        <Route path="sections" element={<SectionsPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route
          path="users"
          element={
            <RequireAdministrator>
              <UsersPage />
            </RequireAdministrator>
          }
        />
        <Route
          path="audit-logs"
          element={
            <RequireAdministrator>
              <AuditTrailPage />
            </RequireAdministrator>
          }
        />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
