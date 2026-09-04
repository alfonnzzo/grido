import { test } from 'node:test'
import assert from 'node:assert'
import { proximoMartes } from './proximoMartes.js'

const casos = [
  ['2026-09-04T10:00:00', 'un viernes'],
  ['2026-09-08T10:00:00', 'un martes temprano'],
  ['2026-09-08T23:59:59', 'un martes justo al filo'],
  ['2026-09-07T00:00:01', 'un lunes'],
  ['2026-09-09T08:00:00', 'un miercoles'],
]

for (const [fecha, desc] of casos) {
  test(`desde ${desc} apunta a un martes futuro`, () => {
    const ahora = new Date(fecha)
    const r = new Date(proximoMartes(ahora))
    assert.strictEqual(r.getDay(), 2, 'tiene que caer martes')
    assert.ok(r.getTime() >= ahora.getTime(), 'nunca puede quedar en el pasado')
    assert.ok(r.getTime() - ahora.getTime() <= 7 * 86400000, 'nunca mas de una semana')
  })
}
