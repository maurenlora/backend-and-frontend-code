import { requireUsuario } from '@/lib/session'
import { contarCarrito, listarProductos } from '@/lib/queries'
import { ProductosView } from '@/components/productos-view'

export default async function ProductosPage() {
  const usuario = await requireUsuario()
  const [productos, cantidad] = await Promise.all([
    listarProductos(),
    contarCarrito(usuario.id),
  ])
  return <ProductosView productos={productos} cantidadInicial={cantidad} />
}
