'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import { ShoppingCart } from 'lucide-react'
import {
  actualizarCantidad,
  confirmarCompra,
  vaciarCarrito,
} from '@/app/actions/carrito'
import { formatPrecio } from '@/lib/format'
import type { ItemCarrito } from '@/lib/queries'
import styles from '@/styles/carrito.module.scss'

export function CarritoView({ itemsIniciales }: { itemsIniciales: ItemCarrito[] }) {
  const router = useRouter()
  const [items, setItems] = useState(itemsIniciales)
  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [comprando, setComprando] = useState(false)
  const [, startTransition] = useTransition()

  const cantidadTotal = items.reduce((acc, i) => acc + i.cantidad, 0)
  const total = items.reduce((acc, i) => acc + i.producto.precio * i.cantidad, 0)

  function cambiar(item: ItemCarrito, cantidad: number) {
    setSuccessMessage('')
    setErrorMessage('')
    setItems((prev) =>
      cantidad <= 0
        ? prev.filter((i) => i.producto.idProducto !== item.producto.idProducto)
        : prev.map((i) =>
            i.producto.idProducto === item.producto.idProducto ? { ...i, cantidad } : i,
          ),
    )
    startTransition(async () => {
      setItems(await actualizarCantidad(item.producto.idProducto, cantidad))
    })
  }

  function vaciar() {
    setItems([])
    startTransition(async () => {
      setItems(await vaciarCarrito())
    })
  }

  async function confirmar() {
    setComprando(true)
    setErrorMessage('')
    setSuccessMessage('')
    const res = await confirmarCompra()
    setComprando(false)
    if (!res.ok) {
      setErrorMessage(res.error)
      router.refresh()
      return
    }
    setItems([])
    setSuccessMessage(`Compra #${res.idCompra} realizada correctamente.`)
    setTimeout(() => router.push('/mis-compras'), 1200)
  }

  return (
    <div className={styles['carrito-page']}>
      <header className={styles['page-header']}>
        <div className={styles['header-content']}>
          <span className={styles.eyebrow}>TU COMPRA</span>
          <h1>Carrito</h1>
          <p>Revisa los productos antes de confirmar tu compra.</p>
        </div>
        <Link href="/productos" className={styles['continue-button']}>
          ← Seguir comprando
        </Link>
      </header>

      {successMessage && (
        <div className={styles['success-message']} role="status">
          {successMessage}
        </div>
      )}
      {errorMessage && (
        <div className={styles['error-message']} role="alert">
          {errorMessage}
        </div>
      )}

      {items.length === 0 ? (
        <section className={styles['empty-cart']}>
          <div className={styles['empty-icon']} aria-hidden="true">
            <ShoppingCart size={48} strokeWidth={1.5} />
          </div>
          <h2>Tu carrito está vacío</h2>
          <p>Agrega algunos productos para comenzar tu compra.</p>
          <Link href="/productos" className={styles['primary-button']}>
            Ver productos
          </Link>
        </section>
      ) : (
        <main className={styles['cart-layout']}>
          <section className={styles['cart-items-section']}>
            <div className={styles['section-header']}>
              <div>
                <h2>Productos seleccionados</h2>
                <span>{cantidadTotal} unidades</span>
              </div>
              <button type="button" className={styles['clear-button']} onClick={vaciar}>
                Vaciar carrito
              </button>
            </div>

            <div className={styles['cart-items']}>
              {items.map((item) => (
                <article key={item.producto.idProducto} className={styles['cart-item']}>
                  <div className={styles['item-image']} aria-hidden="true">
                    <span>Producto</span>
                  </div>

                  <div className={styles['item-main']}>
                    <h3>{item.producto.nombre}</h3>
                    <p className={styles['item-price']}>
                      {formatPrecio(item.producto.precio)} por unidad
                    </p>
                    <div className={styles['item-stock']}>
                      {item.producto.stock} unidades disponibles
                    </div>
                  </div>

                  <div className={styles['item-controls']}>
                    <div className={styles['quantity-control']}>
                      <button
                        type="button"
                        aria-label={`Disminuir cantidad de ${item.producto.nombre}`}
                        onClick={() => cambiar(item, item.cantidad - 1)}
                      >
                        −
                      </button>
                      <span aria-live="polite">{item.cantidad}</span>
                      <button
                        type="button"
                        aria-label={`Aumentar cantidad de ${item.producto.nombre}`}
                        disabled={item.cantidad >= item.producto.stock}
                        onClick={() => cambiar(item, item.cantidad + 1)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className={styles['remove-button']}
                      onClick={() => cambiar(item, 0)}
                    >
                      Eliminar
                    </button>
                  </div>

                  <div className={styles['item-subtotal']}>
                    <span>Subtotal</span>
                    <strong>{formatPrecio(item.producto.precio * item.cantidad)}</strong>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <aside className={styles['cart-summary']}>
            <h2>Resumen de compra</h2>
            <div className={styles['summary-row']}>
              <span>Productos</span>
              <strong>{cantidadTotal}</strong>
            </div>
            <div className={styles['summary-row']}>
              <span>Subtotal</span>
              <strong>{formatPrecio(total)}</strong>
            </div>
            <div className={styles['summary-divider']} />
            <div className={styles['summary-total']}>
              <span>Total</span>
              <strong>{formatPrecio(total)}</strong>
            </div>
            <button
              type="button"
              className={styles['checkout-button']}
              disabled={comprando}
              onClick={confirmar}
            >
              {comprando ? 'Procesando compra...' : 'Confirmar compra'}
            </button>
            <p className={styles['secure-message']}>Tu compra será procesada de forma segura.</p>
          </aside>
        </main>
      )}
    </div>
  )
}
