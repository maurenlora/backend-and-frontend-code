'use client'

import Link from 'next/link'
import { useState, useTransition } from 'react'
import { ShoppingCart } from 'lucide-react'
import { agregarAlCarrito } from '@/app/actions/carrito'
import { formatPrecio } from '@/lib/format'
import type { Producto } from '@/lib/queries'
import styles from '@/styles/productos.module.scss'

export function ProductosView({
  productos,
  cantidadInicial,
}: {
  productos: Producto[]
  cantidadInicial: number
}) {
  const [cantidadCarrito, setCantidadCarrito] = useState(cantidadInicial)
  const [errorMessage, setErrorMessage] = useState('')
  const [pendiente, setPendiente] = useState<number | null>(null)
  const [, startTransition] = useTransition()

  function agregar(producto: Producto) {
    setErrorMessage('')
    setPendiente(producto.idProducto)
    startTransition(async () => {
      const res = await agregarAlCarrito(producto.idProducto)
      if (typeof res.cantidad === 'number') setCantidadCarrito(res.cantidad)
      if (!res.ok) setErrorMessage(res.error)
      setPendiente(null)
    })
  }

  return (
    <div className={styles['productos-page']}>
      <header className={styles['page-header']}>
        <div className={styles['header-content']}>
          <span className={styles.eyebrow}>TIENDA</span>
          <h1>Productos</h1>
          <p>Encuentra los productos disponibles y agrégalos a tu carrito.</p>
        </div>

        <Link href="/carrito" className={styles['cart-button']}>
          <ShoppingCart className={styles['cart-icon']} size={18} aria-hidden="true" />
          <span>
            Carrito <strong aria-label={`${cantidadCarrito} unidades`}>{cantidadCarrito}</strong>
          </span>
        </Link>
      </header>

      {errorMessage && (
        <div className={styles['error-message']} role="alert">
          {errorMessage}
        </div>
      )}

      {productos.length > 0 ? (
        <main className={styles['productos-grid']}>
          {productos.map((producto) => (
            <article key={producto.idProducto} className={styles['producto-card']}>
              <div className={styles['producto-image']} aria-hidden="true">
                <span>Producto</span>
              </div>

              <div className={styles['producto-content']}>
                <h2>{producto.nombre}</h2>
                <p className={styles['producto-price']}>{formatPrecio(producto.precio)}</p>

                <div className={styles['producto-stock']}>
                  {producto.stock > 0 ? (
                    <>
                      <span className={styles['stock-available']}>Disponible</span>
                      <span>{producto.stock} unidades</span>
                    </>
                  ) : (
                    <span className={styles['stock-empty']}>Sin stock</span>
                  )}
                </div>

                <button
                  type="button"
                  className={styles['add-button']}
                  disabled={producto.stock <= 0 || pendiente === producto.idProducto}
                  onClick={() => agregar(producto)}
                >
                  {producto.stock > 0 ? 'Agregar al carrito' : 'Agotado'}
                </button>
              </div>
            </article>
          ))}
        </main>
      ) : (
        <div className={styles['empty-container']}>
          <h2>No hay productos disponibles</h2>
          <p>Por el momento no tenemos productos para mostrar.</p>
        </div>
      )}
    </div>
  )
}
