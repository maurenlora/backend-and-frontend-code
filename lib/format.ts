const numero = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })

export function formatPrecio(valor: number) {
  return `$${numero.format(valor)}`
}

export function formatFecha(fecha: Date | string) {
  const d = new Date(fecha)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}
