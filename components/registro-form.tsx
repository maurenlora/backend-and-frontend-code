'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { authClient } from '@/lib/auth-client'
import styles from '@/styles/registro.module.scss'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Campo = 'nombre' | 'correo' | 'telefono' | 'password'

export function RegistroForm() {
  const router = useRouter()
  const [form, setForm] = useState({ nombre: '', correo: '', telefono: '', password: '' })
  const [touched, setTouched] = useState<Record<Campo, boolean>>({
    nombre: false,
    correo: false,
    telefono: false,
    password: false,
  })
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const invalido: Record<Campo, boolean> = {
    nombre: !form.nombre.trim(),
    correo: !EMAIL_RE.test(form.correo.trim()),
    telefono: !form.telefono.trim(),
    password: form.password.length < 6,
  }
  const mostrar = (c: Campo) => touched[c] && invalido[c]

  function campo(c: Campo) {
    return {
      id: c,
      value: form[c],
      onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
        setForm((f) => ({ ...f, [c]: e.target.value })),
      onBlur: () => setTouched((t) => ({ ...t, [c]: true })),
      'aria-invalid': mostrar(c),
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setTouched({ nombre: true, correo: true, telefono: true, password: true })
    if (Object.values(invalido).some(Boolean)) return

    setLoading(true)
    setErrorMessage('')
    setSuccessMessage('')
    const { error } = await authClient.signUp.email({
      name: form.nombre.trim(),
      email: form.correo.trim(),
      password: form.password,
      telefono: form.telefono.trim(),
    })
    if (error) {
      setErrorMessage('No se pudo crear la cuenta. Verifica los datos e intenta nuevamente.')
      setLoading(false)
      return
    }
    setSuccessMessage('Cuenta creada correctamente. Redirigiendo...')
    router.push('/productos')
    router.refresh()
  }

  return (
    <div className={styles['registro-page']}>
      <div className={styles['registro-card']}>
        <div className={styles['registro-header']}>
          <span className={styles.eyebrow}>CREAR CUENTA</span>
          <h1>Registrarse</h1>
          <p>Crea tu cuenta para comenzar a comprar.</p>
        </div>

        <form onSubmit={onSubmit} className={styles['registro-form']} noValidate>
          <div className={styles['form-group']}>
            <label htmlFor="nombre">Nombre</label>
            <input type="text" placeholder="Tu nombre" autoComplete="name" {...campo('nombre')} />
            {mostrar('nombre') && <small>El nombre es obligatorio.</small>}
          </div>

          <div className={styles['form-group']}>
            <label htmlFor="correo">Correo</label>
            <input
              type="email"
              placeholder="correo@ejemplo.com"
              autoComplete="email"
              {...campo('correo')}
            />
            {mostrar('correo') && <small>Ingresa un correo válido.</small>}
          </div>

          <div className={styles['form-group']}>
            <label htmlFor="telefono">Teléfono</label>
            <input type="tel" placeholder="3001234567" autoComplete="tel" {...campo('telefono')} />
            {mostrar('telefono') && <small>El teléfono es obligatorio.</small>}
          </div>

          <div className={styles['form-group']}>
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              placeholder="********"
              autoComplete="new-password"
              {...campo('password')}
            />
            {mostrar('password') && <small>La contraseña debe tener al menos 6 caracteres.</small>}
          </div>

          {errorMessage && (
            <div className={styles['error-message']} role="alert">
              {errorMessage}
            </div>
          )}
          {successMessage && (
            <div className={styles['success-message']} role="status">
              {successMessage}
            </div>
          )}

          <button type="submit" disabled={loading}>
            {loading ? 'Creando cuenta...' : 'Crear cuenta'}
          </button>
        </form>

        <div className={styles['login-link']}>
          ¿Ya tienes una cuenta? <Link href="/login">Iniciar sesión</Link>
        </div>
      </div>
    </div>
  )
}
