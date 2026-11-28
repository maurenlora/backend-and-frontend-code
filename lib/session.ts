import 'server-only'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'

export async function getUsuario() {
  const session = await auth.api.getSession({ headers: await headers() })
  return session?.user ?? null
}

export async function requireUsuario() {
  const usuario = await getUsuario()
  if (!usuario) redirect('/login')
  return usuario
}
