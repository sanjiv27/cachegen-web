import { useEffect, useRef } from 'react'

export function useScrollReveal(className = 'reveal') {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          observer.unobserve(el)
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )
    el.classList.add(className)
    observer.observe(el)
    return () => observer.disconnect()
  }, [className])

  return ref
}
