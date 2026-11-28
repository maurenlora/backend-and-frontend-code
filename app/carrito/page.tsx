import { requireUsuario } from '@/lib/session'
import { obtenerCarrito } from '@/lib/queries'
import { CarritoView } from '@/components/carrito-view'

export default async function CarritoPage() {
  const usuario = await requireUsuario()
  const items = await obtenerCarrito(usuario.id)
  return <CarritoView itemsIniciales={items} />
}
