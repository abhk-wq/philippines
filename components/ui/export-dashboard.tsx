"use client"

import React from 'react'
import { motion, useAnimation } from 'framer-motion'
import { TruckIcon, Building2, Globe2 } from 'lucide-react'

function useCountUp(target: number, duration = 1200) {
  const [value, setValue] = React.useState(0)
  React.useEffect(() => {
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t
      setValue(Math.round(target * eased))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, duration])
  return value
}

export default function ExportDashboard({ className }: { className?: string }) {
  const shipments = useCountUp(65000000)
  const companies = useCountUp(18500, 1400)
  const countries = useCountUp(180, 900)

  const controls = useAnimation()
  React.useEffect(() => {
    controls.start({ opacity: 1, y: 0 })
  }, [controls])

  return (
    <div className={"rounded-2xl bg-white/10 border border-white/20 p-6 " + (className || '')}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white/90 font-semibold">Export Overview</h3>
        <div className="text-xs text-white/60">Live preview</div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={controls} transition={{ delay: 0.05 }} className="rounded-xl bg-white/15 border border-white/20 p-4">
          <div className="flex items-center gap-2 text-white/80 text-xs"><TruckIcon className="h-4 w-4"/> Shipments</div>
          <div className="mt-1 text-white text-xl font-bold">{Intl.NumberFormat().format(shipments)}</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={controls} transition={{ delay: 0.15 }} className="rounded-xl bg-white/15 border border-white/20 p-4">
          <div className="flex items-center gap-2 text-white/80 text-xs"><Building2 className="h-4 w-4"/> Exporters</div>
          <div className="mt-1 text-white text-xl font-bold">{Intl.NumberFormat().format(companies)}</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={controls} transition={{ delay: 0.25 }} className="rounded-xl bg-white/15 border border-white/20 p-4">
          <div className="flex items-center gap-2 text-white/80 text-xs"><Globe2 className="h-4 w-4"/> Destinations</div>
          <div className="mt-1 text-white text-xl font-bold">{countries}</div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={controls} transition={{ delay: 0.35 }} className="mt-4">
        <div className="rounded-lg bg-white/10 border border-white/20 p-3 text-white/80 text-sm">
          Trending: Automotive, Electronics, Agricultural products
        </div>
      </motion.div>
    </div>
  )
}
