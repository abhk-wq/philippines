"use client"

import React from 'react'
import HeroSection9 from '@/components/ui/hero-section-9'
import { Ship, Globe2, ShieldCheck, Sparkles } from 'lucide-react'

export default function HeroSection9Demo() {
  const highlights = [
    { icon: Ship, label: 'Seamless logistics', desc: 'From port to warehouse with tracked milestones.' },
    { icon: Globe2, label: 'Global coverage', desc: '190+ countries and 70M+ shipment records.' },
    { icon: ShieldCheck, label: 'Trusted data', desc: 'Validated trade intelligence with daily refreshes.' },
    { icon: Sparkles, label: 'Actionable insights', desc: 'Spot trends, suppliers, and lanes instantly.' },
  ]

  return (
    <div className="py-10">
      <HeroSection9
        title="Trade intelligence, faster"
        subtitle="Search Mexico import/export data with live filters, curated insights, and ready-to-export CSVs."
        actions={[
          { text: 'Start searching', variant: 'default', onClick: () => {} },
          { text: 'View pricing', variant: 'outline', onClick: () => {} },
        ]}
        stats={[
          { label: 'Shipments', value: '70M+', icon: <Ship className="h-4 w-4 text-blue-600" /> },
          { label: 'Countries', value: '190+', icon: <Globe2 className="h-4 w-4 text-emerald-600" /> }
        ]}
        images={[
          'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1200&q=80'
        ]}
      />
    </div>
  )
}
