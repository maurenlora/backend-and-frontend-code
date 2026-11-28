'use client'

import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'

export function LogoutButton({ className }: { className?: string }) {
  const router = useRouter()

  async function cerrarSesion() {
    await authClient.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <button type="button" className={className} onClick={cerrarSesion}>
      Cerrar sesión
    </button>
  )
}
