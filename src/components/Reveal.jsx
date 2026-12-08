import { useEffect, useState } from 'react'

// Secção que aparece suavemente quando entra no ecrã
export default function Reveal({ children, className = '', as: Tag = 'section' }) {
  const [el, setEl] = useState(null)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setVis(true), io.disconnect()), { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [el])
  return <Tag ref={setEl} className={`reveal ${vis ? 'is-in' : ''} ${className}`}>{children}</Tag>
}
