import { redirect } from 'next/navigation'
import { getUsuario } from '@/lib/session'
import { LoginForm } from '@/components/login-form'

export default async function LoginPage() {
  if (await getUsuario()) redirect('/productos')
  return <LoginForm />
}
