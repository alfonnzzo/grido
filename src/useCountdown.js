import { useState, useEffect, useCallback } from 'react'

/**
 * Hook que retorna el tiempo restante hasta targetDate,
 * actualizándose cada segundo.
 */
export function useCountdown(targetDate) {
  const calc = useCallback(() => {
    const diff = new Date(targetDate) - Date.now()
    if (diff <= 0) return { days: 0, hours: 0, mins: 0, secs: 0, expired: true }
    return {
      days:    Math.floor(diff / 86400000),
      hours:   Math.floor((diff % 86400000) / 3600000),
      mins:    Math.floor((diff % 3600000)  / 60000),
      secs:    Math.floor((diff % 60000)    / 1000),
      expired: false,
    }
  }, [targetDate])

  const [time, setTime] = useState(calc)

  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000)
    return () => clearInterval(id)
  }, [calc])

  return time
}