'use client'

import React from 'react'

function formatTarget(value: string): { display: (n: number) => string; target: number } {
  // Handle formats like '70M+', '20K+', '190+', '24/7'
  if (value.includes('/')) {
    return { display: () => value, target: 0 }
  }
  const plus = value.endsWith('+')
  const base = plus ? value.slice(0, -1) : value
  const unitMatch = base.match(/(\d+(?:\.\d+)?)([KkMm])?/)
  if (!unitMatch) return { display: () => value, target: 0 }
  const num = parseFloat(unitMatch[1])
  const unit = unitMatch[2]?.toLowerCase()
  const multiplier = unit === 'm' ? 1_000_000 : unit === 'k' ? 1_000 : 1
  const target = Math.round(num * multiplier)
  const suffix = plus ? '+' : ''
  const unitSuffix = unit === 'm' ? 'M' : unit === 'k' ? 'K' : ''
  const display = (n: number) => {
    // Compact formatting back to K/M with suffix
    if (unitSuffix === 'M') {
      const v = n / 1_000_000
      return `${Math.round(v)}M${suffix}`
    }
    if (unitSuffix === 'K') {
      const v = n / 1_000
      return `${Math.round(v)}K${suffix}`
    }
    return `${Math.round(n)}${suffix}`
  }
  return { display, target }
}

export default function Stats() {
  const stats = [
    { number: '70M+', label: 'Shipment Records' },
    { number: '190+', label: 'Countries' },
    { number: '20K+', label: 'Active Users' },
    { number: '24/7', label: 'Data Updates' }
  ]

  const [values, setValues] = React.useState<number[]>(() =>
    stats.map((s) => {
      const f = formatTarget(s.number)
      return f.target > 0 ? Math.max(0, Math.round(f.target * 0.2)) : 0
    })
  )
  const [started, setStarted] = React.useState(false)
  const ref = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setStarted(true)
        })
      },
      { threshold: 0.3 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  React.useEffect(() => {
    if (!started) return
    let raf = 0
    const start = performance.now()
    const duration = 1500
    const targets = stats.map((s) => formatTarget(s.number).target)

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t // easeInOutQuad
      setValues(targets.map((target) => Math.round(target * eased)))
      if (t < 1) {
        raf = requestAnimationFrame(tick)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [started])

  return (
    <section className="bg-blue-600 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4" ref={ref}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const { display, target } = formatTarget(stat.number)
            const value = target > 0 ? display(values[index]) : stat.number
            return (
              <div key={index} className="text-center text-white">
                <div className="text-4xl md:text-5xl font-bold mb-2">{value}</div>
                <p className="text-blue-100 text-sm md:text-base">{stat.label}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
