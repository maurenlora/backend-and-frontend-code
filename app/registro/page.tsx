import { redirect } from 'next/navigation'
import { getUsuario } from '@/lib/session'
import { RegistroForm } from '@/components/registro-form'

export default async function RegistroPage() {
  if (await getUsuario()) redirect('/productos')
  return <RegistroForm />
}
