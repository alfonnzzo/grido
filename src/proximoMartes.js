/**
 * Devuelve el próximo martes a las 23:59:59 en formato ISO.
 * La promo 2x1 es semanal, así que el contador se renueva solo
 * en vez de quedar vencido con una fecha fija.
 */
export function proximoMartes(ahora = new Date()) {
  const d = new Date(ahora)
  d.setHours(23, 59, 59, 0)
  const faltan = (2 - d.getDay() + 7) % 7 // 2 = martes
  if (faltan > 0) d.setDate(d.getDate() + faltan)
  else if (d.getTime() < ahora.getTime()) d.setDate(d.getDate() + 7)
  return d.toISOString()
}
