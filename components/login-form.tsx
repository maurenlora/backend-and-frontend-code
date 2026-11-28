'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { authClient } from '@/lib/auth-client'
import styles from '@/styles/login.module.scss'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function LoginForm() {
  const router = useRouter()
  const [correo, setCorreo] = useState('')
  const [password, setPassword] = useState('')
  const [touched, setTouched] = useState({ correo: false, password: false })
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const correoRequerido = touched.correo && !correo.trim()
  const correoInvalido = touched.correo && !!correo.trim() && !EMAIL_RE.test(correo)
  const passwordInvalido = touched.password && !password

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setTouched({ correo: true, password: true })
    if (!correo.trim() || !EMAIL_RE.test(correo) || !password) return

    setLoading(true)
    setErrorMessage('')
    const { error } = await authClient.signIn.email({ email: correo.trim(), password })
    if (error) {
      setErrorMessage('Correo o contraseña incorrectos.')
      setLoading(false)
      return
    }
    router.push('/productos')
    router.refresh()
  }

  return (
    <div className={styles['login-page']}>
      <div className={styles['login-container']}>
        <div className={styles['login-card']}>
          <div className={styles['login-header']}>
            <span className={styles.eyebrow}>GESTIÓN DE COMPRAS</span>
            <h1>Bienvenido</h1>
            <p>Inicia sesión para continuar con tus compras.</p>
          </div>

          <form onSubmit={onSubmit} className={styles['login-form']} noValidate>
            <div className={styles['form-group']}>
              <label htmlFor="correo">Correo electrónico</label>
              <input
                id="correo"
                type="email"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, correo: true }))}
                placeholder="correo@ejemplo.com"
                autoComplete="email"
                aria-invalid={correoRequerido || correoInvalido}
              />
              {correoRequerido && (
                <small className={styles['field-error']}>El correo electrónico es obligatorio.</small>
              )}
              {correoInvalido && (
                <small className={styles['field-error']}>Ingresa un correo electrónico válido.</small>
              )}
            </div>

            <div className={styles['form-group']}>
              <label htmlFor="password">Contraseña</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, password: true }))}
                placeholder="Ingresa tu contraseña"
                autoComplete="current-password"
                aria-invalid={passwordInvalido}
              />
              {passwordInvalido && (
                <small className={styles['field-error']}>La contraseña es obligatoria.</small>
              )}
            </div>

            {errorMessage && (
              <div className={styles['login-error']} role="alert">
                <span className={styles['error-icon']} aria-hidden="true">
                  !
                </span>
                <span>{errorMessage}</span>
              </div>
            )}

            <button type="submit" className={styles['login-button']} disabled={loading}>
              {loading ? (
                <>
                  <span className={styles['button-spinner']} aria-hidden="true" />
                  <span>Iniciando sesión...</span>
                </>
              ) : (
                <span>Iniciar sesión</span>
              )}
            </button>
          </form>

          <div className={styles['register-section']}>
            <span>¿No tienes una cuenta?</span>
            <Link href="/registro">Crear una cuenta</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
