'use client';

import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Ship, Users, Building2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useEffect, useRef, useState } from 'react';

const cards = [
  {
    color: 'bg-blue-600',
    icon: Ship,
    value: 232,
    suffix: 'M+',
    title: 'Total Shipment',
    desc: 'Comprehensive records of all export shipments from Mexico with dates, values, and destinations.',
    cta: 'View Exports',
  },
  {
    color: 'bg-indigo-600',
    icon: Users,
    value: 271,
    suffix: 'K+',
    title: 'Supplier Count',
    desc: 'Database of verified suppliers and manufacturers exporting products from Mexico globally.',
    cta: 'View Countries',
  },
  {
    color: 'bg-purple-700',
    icon: Building2,
    value: 81,
    suffix: 'K+',
    title: 'Exporter',
    desc: 'Detailed company profiles of active exporters with trade history and product categories.',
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

export default function ExportStatisticsCard() {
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
