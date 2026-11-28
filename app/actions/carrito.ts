'use server'

import { and, eq, inArray, sql } from 'drizzle-orm'
import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { carritoItem, compra, detalleCompra, producto } from '@/lib/db/schema'
import { contarCarrito, obtenerCarrito } from '@/lib/queries'

type Resultado = { ok: true } | { ok: false; error: string }

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error('No autorizado')
  return session.user.id
}

function cantidadValida(cantidad: unknown): cantidad is number {
  return Number.isInteger(cantidad) && (cantidad as number) > 0 && (cantidad as number) <= 1000
}

export async function agregarAlCarrito(idProducto: number) {
  const userId = await getUserId()
  if (!Number.isInteger(idProducto)) {
    return { ok: false as const, error: 'Producto inválido.' }
  }

  const [p] = await db
    .select()
    .from(producto)
    .where(and(eq(producto.idProducto, idProducto), eq(producto.activo, true)))
  if (!p) return { ok: false as const, error: 'El producto no está disponible.' }

  const [actual] = await db
    .select({ cantidad: carritoItem.cantidad })
    .from(carritoItem)
    .where(and(eq(carritoItem.userId, userId), eq(carritoItem.idProducto, idProducto)))

  const nuevaCantidad = (actual?.cantidad ?? 0) + 1
  if (nuevaCantidad > p.stock) {
    return {
      ok: false as const,
      error: `No hay más unidades disponibles de ${p.nombre}.`,
      cantidad: await contarCarrito(userId),
    }
  }

  await db
    .insert(carritoItem)
    .values({ userId, idProducto, cantidad: 1 })
    .onConflictDoUpdate({
      target: [carritoItem.userId, carritoItem.idProducto],
      set: { cantidad: sql`${carritoItem.cantidad} + 1` },
    })

  revalidatePath('/carrito')
  return { ok: true as const, cantidad: await contarCarrito(userId) }
}

export async function actualizarCantidad(idProducto: number, cantidad: number) {
  const userId = await getUserId()
  if (!Number.isInteger(idProducto)) return obtenerCarrito(userId)

  if (cantidad <= 0) {
    await db
      .delete(carritoItem)
      .where(and(eq(carritoItem.userId, userId), eq(carritoItem.idProducto, idProducto)))
  } else if (cantidadValida(cantidad)) {
    const [p] = await db.select().from(producto).where(eq(producto.idProducto, idProducto))
    if (p) {
      await db
        .update(carritoItem)
        .set({ cantidad: Math.min(cantidad, p.stock) })
        .where(and(eq(carritoItem.userId, userId), eq(carritoItem.idProducto, idProducto)))
    }
  }

  revalidatePath('/productos')
  return obtenerCarrito(userId)
}

export async function vaciarCarrito() {
  const userId = await getUserId()
  await db.delete(carritoItem).where(eq(carritoItem.userId, userId))
  revalidatePath('/productos')
  return obtenerCarrito(userId)
}

export async function confirmarCompra(): Promise<Resultado & { idCompra?: number }> {
  const userId = await getUserId()

  try {
    const idCompra = await db.transaction(async (tx) => {
      const items = await tx
        .select()
        .from(carritoItem)
        .where(eq(carritoItem.userId, userId))
      if (items.length === 0) throw new Error('Tu carrito está vacío.')

      const productos = await tx
        .select()
        .from(producto)
        .where(inArray(producto.idProducto, items.map((i) => i.idProducto)))
        .for('update')

      let total = 0
      const detalles = items.map((item) => {
        const p = productos.find((x) => x.idProducto === item.idProducto)
        if (!p || !p.activo) {
          throw new Error('Uno de los productos ya no está disponible.')
        }
        if (!cantidadValida(item.cantidad)) throw new Error('Cantidad inválida.')
        if (p.stock < item.cantidad) {
          throw new Error(
            `Stock insuficiente para el producto ${p.nombre}. Disponible: ${p.stock}`,
          )
        }
        const precio = Number(p.precio)
        const subtotal = precio * item.cantidad
        total += subtotal
        return {
          idProducto: p.idProducto,
          nombreProducto: p.nombre,
          cantidad: item.cantidad,
          precioUnitario: precio.toFixed(2),
          subtotal: subtotal.toFixed(2),
        }
      })

      const [nueva] = await tx
        .insert(compra)
        .values({ userId, total: total.toFixed(2) })
        .returning({ idCompra: compra.idCompra })

      await tx
        .insert(detalleCompra)
        .values(detalles.map((d) => ({ ...d, idCompra: nueva.idCompra })))

      for (const d of detalles) {
        await tx
          .update(producto)
          .set({ stock: sql`${producto.stock} - ${d.cantidad}` })
          .where(eq(producto.idProducto, d.idProducto))
      }

      await tx.delete(carritoItem).where(eq(carritoItem.userId, userId))
      return nueva.idCompra
    })

    revalidatePath('/productos')
    revalidatePath('/mis-compras')
    return { ok: true, idCompra }
  } catch (error) {
    console.error('Error al confirmar compra:', error)
    const mensaje =
      error instanceof Error && !('code' in error)
        ? error.message
        : 'No se pudo procesar la compra. Intenta nuevamente.'
    return { ok: false, error: mensaje }
  }
}
