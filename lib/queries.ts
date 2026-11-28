import 'server-only'
import { asc, desc, eq, inArray, sum } from 'drizzle-orm'
import { db } from '@/lib/db'
import { carritoItem, compra, detalleCompra, producto } from '@/lib/db/schema'

export type Producto = {
  idProducto: number
  nombre: string
  precio: number
  stock: number
}

export type ItemCarrito = {
  producto: Producto
  cantidad: number
}

export type Compra = {
  idCompra: number
  fecha: string
  total: number
  detalles: {
    idProducto: number
    nombreProducto: string
    cantidad: number
    precioUnitario: number
    subtotal: number
  }[]
}

export async function listarProductos(): Promise<Producto[]> {
  const rows = await db
    .select()
    .from(producto)
    .where(eq(producto.activo, true))
    .orderBy(asc(producto.idProducto))
  return rows.map((p) => ({
    idProducto: p.idProducto,
    nombre: p.nombre,
    precio: Number(p.precio),
    stock: p.stock,
  }))
}

export async function obtenerCarrito(userId: string): Promise<ItemCarrito[]> {
  const rows = await db
    .select({ item: carritoItem, producto })
    .from(carritoItem)
    .innerJoin(producto, eq(carritoItem.idProducto, producto.idProducto))
    .where(eq(carritoItem.userId, userId))
    .orderBy(asc(producto.nombre))
  return rows.map(({ item, producto: p }) => ({
    cantidad: item.cantidad,
    producto: {
      idProducto: p.idProducto,
      nombre: p.nombre,
      precio: Number(p.precio),
      stock: p.stock,
    },
  }))
}

export async function contarCarrito(userId: string) {
  const [row] = await db
    .select({ total: sum(carritoItem.cantidad) })
    .from(carritoItem)
    .where(eq(carritoItem.userId, userId))
  return Number(row?.total ?? 0)
}

export async function listarCompras(userId: string): Promise<Compra[]> {
  const compras = await db
    .select()
    .from(compra)
    .where(eq(compra.userId, userId))
    .orderBy(desc(compra.fecha))
  if (compras.length === 0) return []

  const detalles = await db
    .select()
    .from(detalleCompra)
    .where(inArray(detalleCompra.idCompra, compras.map((c) => c.idCompra)))
    .orderBy(asc(detalleCompra.idDetalle))

  return compras.map((c) => ({
    idCompra: c.idCompra,
    fecha: c.fecha.toISOString(),
    total: Number(c.total),
    detalles: detalles
      .filter((d) => d.idCompra === c.idCompra)
      .map((d) => ({
        idProducto: d.idProducto,
        nombreProducto: d.nombreProducto,
        cantidad: d.cantidad,
        precioUnitario: Number(d.precioUnitario),
        subtotal: Number(d.subtotal),
      })),
  }))
}
