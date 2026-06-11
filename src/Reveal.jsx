import { useEffect, useRef } from 'react'

/**
 * Wrapper que aplica la clase .visible cuando el elemento
 * entra en el viewport (animación de aparición suave).
 *
 * @param {string}  tag       - Etiqueta HTML a renderizar (div por defecto)
 * @param {string}  className - Clases adicionales
 * @param {number}  delay     - Delay en ms antes de añadir .visible
 */
export function Reveal({ children, tag: Tag = 'div', className = '', delay = 0, ...props }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (!('IntersectionObserver' in window)) {
      el.classList.add('visible')
      return
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add('visible'), delay)
          obs.unobserve(el)
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [delay])

  return (
    <Tag ref={ref} className={`reveal ${className}`} {...props}>
      {children}
    </Tag>
  )
}