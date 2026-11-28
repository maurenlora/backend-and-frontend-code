import styles from '@/styles/productos.module.scss'

export default function Loading() {
  return (
    <div className={styles['productos-page']}>
      <div className={styles['loading-container']} role="status">
        <div className={styles['loading-spinner']} aria-hidden="true" />
        <p>Cargando productos...</p>
      </div>
    </div>
  )
}
