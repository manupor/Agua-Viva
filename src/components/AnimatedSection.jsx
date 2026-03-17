import React from 'react'
import { useInView } from '../hooks/useInView'

export function AnimatedSection({ children, className = '', delay = 0, direction = 'up' }) {
  const [ref, inView] = useInView()

  const base = 'transition-all duration-700 ease-out'
  const hidden = {
    up: 'opacity-0 translate-y-10',
    down: 'opacity-0 -translate-y-10',
    left: 'opacity-0 translate-x-10',
    right: 'opacity-0 -translate-x-10',
    fade: 'opacity-0',
    scale: 'opacity-0 scale-95',
  }[direction] ?? 'opacity-0 translate-y-10'

  return (
    <div
      ref={ref}
      style={{ transitionDelay: inView ? `${delay}ms` : '0ms' }}
      className={`${base} ${inView ? 'opacity-100 translate-y-0 translate-x-0 scale-100' : hidden} ${className}`}
    >
      {children}
    </div>
  )
}
