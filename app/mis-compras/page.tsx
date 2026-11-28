import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'
import { requireUsuario } from '@/lib/session'
import { listarCompras } from '@/lib/queries'
import { formatFecha, formatPrecio } from '@/lib/format'
import styles from '@/styles/mis-compras.module.scss'

export default async function MisComprasPage() {
  const usuario = await requireUsuario()
  const compras = await listarCompras(usuario.id)

  return (
    <div className={styles['mis-compras-page']}>
      <header className={styles['page-header']}>
        <div className={styles['header-content']}>
          <span className={styles.eyebrow}>HISTORIAL</span>
          <h1>Mis compras</h1>
          <p>Consulta las compras realizadas con tu cuenta.</p>
        </div>
        <Link href="/productos" className={styles['continue-button']}>
          ← Seguir comprando
        </Link>
      </header>

      {compras.length === 0 ? (
        <div className={styles['empty-container']}>
          <div className={styles['empty-icon']} aria-hidden="true">
            <ShoppingBag size={48} strokeWidth={1.5} />
          </div>
          <h2>Aún no tienes compras</h2>
          <p>Cuando realices tu primera compra aparecerá aquí.</p>
          <Link href="/productos" className={styles['primary-button']}>
            Ver productos
          </Link>
        </div>
      ) : (
        <main className={styles['compras-list']}>
          {compras.map((compra) => (
            <article key={compra.idCompra} className={styles['compra-card']}>
              <div className={styles['compra-header']}>
                <div>
                  <span className={styles.label}>Compra</span>
                  <h2>#{compra.idCompra}</h2>
                </div>
                <time className={styles['compra-date']} dateTime={compra.fecha}>
                  {formatFecha(compra.fecha)}
                </time>
              </div>

              <div className={styles['compra-items']}>
                {compra.detalles.map((detalle) => (
                  <div key={detalle.idProducto} className={styles.detalle}>
                    <div>
                      <strong>{detalle.nombreProducto}</strong>
                      <span>
                        {detalle.cantidad} × {formatPrecio(detalle.precioUnitario)}
                      </span>
                    </div>
                    <strong>{formatPrecio(detalle.subtotal)}</strong>
                  </div>
                ))}
              </div>

              <div className={styles['compra-total']}>
                <span>Total</span>
                <strong>{formatPrecio(compra.total)}</strong>
              </div>
            </article>
          ))}
        </main>
      )}
    </div>
  )
}
