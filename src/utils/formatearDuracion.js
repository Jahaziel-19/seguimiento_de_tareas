export function formatearDuracion(minutos) {
  const horas = Math.floor(minutos / 60)
  const minutosRestantes = minutos % 60

  if (horas === 0) return `${minutosRestantes} min`
  if (minutosRestantes === 0) return `${horas} h`
  return `${horas} h ${minutosRestantes} min`
}
