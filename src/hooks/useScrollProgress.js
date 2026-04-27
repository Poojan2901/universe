import { useState, useEffect } from 'react'

export default function useScrollProgress(ref) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const el = ref?.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const onScroll = () => {
            const rect = el.getBoundingClientRect()
            const total = el.offsetHeight - window.innerHeight
            const scrolled = -rect.top
            setProgress(Math.min(Math.max(scrolled / total, 0), 1))
          }
          window.addEventListener('scroll', onScroll)
          return () => window.removeEventListener('scroll', onScroll)
        }
      },
      { threshold: 0 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref])

  return progress
}