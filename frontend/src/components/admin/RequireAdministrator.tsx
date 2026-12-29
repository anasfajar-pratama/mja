import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { api } from '../../api/client'
import type { AdminUser } from '../../types'

export default function RequireAdministrator({ children }: { children: ReactNode }) {
  const { data: me, isLoading } = useQuery<AdminUser>({
    queryKey: ['me'],
    queryFn: async () => (await api.get<AdminUser>('/me')).data,
  })

  if (isLoading) return <div className="adm-content">Memuat…</div>
  if (me?.role !== 'administrator') return <Navigate to="/admin" replace />

  return <>{children}</>
}
