import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'
import { getUsuario } from '@/lib/session'
import { LogoutButton } from '@/components/logout-button'
import styles from '@/styles/navbar.module.scss'

export async function Navbar() {
  const usuario = await getUsuario()

  return (
    <nav className={styles.navbar}>
      <div className={styles['navbar-container']}>
        <Link href="/productos" className={styles.brand}>
          Gestión de Compras
        </Link>

        {usuario && (
          <>
            <div className={styles['nav-links']}>
              <Link href="/productos">Productos</Link>
              <Link href="/carrito" className={styles['nav-link-cart']}>
                <ShoppingCart className={styles['cart-icon']} size={16} aria-hidden="true" />
                <span>Carrito</span>
              </Link>
              {usuario.rol === 'CLIENTE' && <Link href="/mis-compras">Mis compras</Link>}
            </div>

            <div className={styles['user-menu']}>
              <div className={styles['user-info']}>
                <span className={styles['user-name']}>{usuario.name}</span>
                <span className={styles['user-role']}>{usuario.rol}</span>
              </div>
              <LogoutButton className={styles['logout-button']} />
            </div>
          </>
        )}
      </div>
    </nav>
  )
}
