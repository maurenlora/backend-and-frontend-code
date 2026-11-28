import styles from '@/styles/mis-compras.module.scss'

export default function Loading() {
  return (
    <div className={styles['mis-compras-page']}>
      <div className={styles['loading-container']} role="status">
        <div className={styles['loading-spinner']} aria-hidden="true" />
        <p>Cargando compras...</p>
      </div>
    </div>
  )
}
