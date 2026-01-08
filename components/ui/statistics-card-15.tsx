'use client';

import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Database, Package, FileBarChart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useEffect, useRef, useState } from 'react';

const cards = [
  {
    color: 'bg-blue-600',
    icon: Database,
    value: 65,
    suffix: 'K+',
    title: 'Trade Data Records',
    desc: 'Access comprehensive trade data with detailed shipment records and market intelligence.',
    cta: 'View Data',
  },
  {
    color: 'bg-emerald-600',
    icon: Package,
    value: 35,
    suffix: '+',
    title: 'Shipment Records',
    desc: 'Track importers, quantities, values, and product classifications across all ports.',
    cta: 'View Details',
  },
  {
    color: 'bg-fuchsia-700',
    icon: FileBarChart,
    value: 62,
    suffix: '+',
    title: 'Detailed Customs Data',
    desc: 'Get real-time customs records with HS codes, pricing data, and origin countries.',
    cta: 'Explore Data',
  },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => {
      if (counterRef.current) {
        observer.unobserve(counterRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = value / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      if (currentStep <= steps) {
        setCount(Math.min(Math.floor(increment * currentStep), value));
      } else {
        setCount(value);
        clearInterval(timer);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <div ref={counterRef} className="text-white text-4xl font-bold mb-6">
      {count}{suffix}
    </div>
  );
}

export default function StatisticCard15() {
  return (
    <div className="w-full max-w-8xl mt-8 flex items-center justify-center p-6 lg:p-8">
      <div className="@container grow w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {cards.map((card, i) => (
            <Card key={i} className={cn('rounded-2xl overflow-hidden shadow-lg p-0 border-0', card.color)}>
              <CardContent className="relative overflow-hidden flex flex-col justify-end py-6 px-0 pb-0">
                {/* Icon */}
                <div className="px-6 mb-3.5">
                  <card.icon className="size-8 text-white/60" />
                </div>

                {/* Main content */}
                <div className="flex-1 flex flex-col justify-center items-start px-6 pb-6">
                  <Counter value={card.value} suffix={card.suffix} />
                  <div className="text-white text-lg font-semibold mb-1">{card.title}</div>
                  <div className="text-white/80 text-sm mb-2">{card.desc}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
