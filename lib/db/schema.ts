import {
  boolean,
  integer,
  numeric,
  pgTable,
  primaryKey,
  serial,
  text,
  timestamp,
  varchar,
} from 'drizzle-orm/pg-core'

export const user = pgTable('user', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  emailVerified: boolean('emailVerified').notNull().default(false),
  image: text('image'),
  rol: text('rol').notNull().default('CLIENTE'),
  telefono: text('telefono'),
  activo: boolean('activo').notNull().default(true),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const session = pgTable('session', {
  id: text('id').primaryKey(),
  expiresAt: timestamp('expiresAt').notNull(),
  token: text('token').notNull().unique(),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
  ipAddress: text('ipAddress'),
  userAgent: text('userAgent'),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
})

export const account = pgTable('account', {
  id: text('id').primaryKey(),
  accountId: text('accountId').notNull(),
  providerId: text('providerId').notNull(),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  accessToken: text('accessToken'),
  refreshToken: text('refreshToken'),
  idToken: text('idToken'),
  accessTokenExpiresAt: timestamp('accessTokenExpiresAt'),
  refreshTokenExpiresAt: timestamp('refreshTokenExpiresAt'),
  scope: text('scope'),
  password: text('password'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const verification = pgTable('verification', {
  id: text('id').primaryKey(),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expiresAt: timestamp('expiresAt').notNull(),
  createdAt: timestamp('createdAt').defaultNow(),
  updatedAt: timestamp('updatedAt').defaultNow(),
})

export const producto = pgTable('producto', {
  idProducto: serial('id_producto').primaryKey(),
  nombre: varchar('nombre', { length: 100 }).notNull(),
  precio: numeric('precio', { precision: 10, scale: 2 }).notNull(),
  stock: integer('stock').notNull().default(0),
  activo: boolean('activo').notNull().default(true),
})

export const compra = pgTable('compra', {
  idCompra: serial('id_compra').primaryKey(),
  userId: text('userId').notNull(),
  fecha: timestamp('fecha').notNull().defaultNow(),
  total: numeric('total', { precision: 10, scale: 2 }).notNull(),
})

export const detalleCompra = pgTable('detalle_compra', {
  idDetalle: serial('id_detalle').primaryKey(),
  idCompra: integer('id_compra')
    .notNull()
    .references(() => compra.idCompra, { onDelete: 'cascade' }),
  idProducto: integer('id_producto').notNull(),
  nombreProducto: varchar('nombre_producto', { length: 100 }).notNull(),
  cantidad: integer('cantidad').notNull(),
  precioUnitario: numeric('precio_unitario', { precision: 10, scale: 2 }).notNull(),
  subtotal: numeric('subtotal', { precision: 10, scale: 2 }).notNull(),
})

export const carritoItem = pgTable(
  'carrito_item',
  {
    userId: text('userId').notNull(),
    idProducto: integer('id_producto').notNull(),
    cantidad: integer('cantidad').notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.idProducto] })],
)
