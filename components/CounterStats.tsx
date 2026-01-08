'use client'

import { useEffect, useState, useRef } from 'react'

interface CounterProps {
  end: number
  duration?: number
  suffix?: string
  prefix?: string
}

function Counter({ end, duration = 2000, suffix = '', prefix = '' }: CounterProps) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const counterRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (counterRef.current) {
      observer.observe(counterRef.current)
    }

    return () => {
      if (counterRef.current) {
        observer.unobserve(counterRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (!isVisible) return

    let startTime: number | null = null
    let animationFrame: number

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)

      setCount(Math.floor(progress * end))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
      }
    }
  }, [isVisible, end, duration])

  return (
    <div ref={counterRef}>
      <h3 className="text-4xl font-bold text-gray-900 mb-2">
        {prefix}{count.toLocaleString()}{suffix}
      </h3>
    </div>
  )
}

export default function CounterStats() {
  return (
    <section className="relative py-16 md:py-24 bg-white overflow-hidden">
      {/* Background Decorative Vectors */}
      <div className="absolute inset-0 opacity-5">
        <svg className="absolute top-0 right-0 w-64 h-64" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="100" r="80" fill="#3B82F6" />
        </svg>
        <svg className="absolute bottom-0 left-0 w-48 h-48" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <polygon points="100,20 180,180 20,180" fill="#6366F1" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Trusted by Industry Leaders Worldwide
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our platform powers data-driven decisions for thousands of businesses
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Stat Card 1 */}
          <div className="relative bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-blue-600 rounded-lg p-3">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
              </div>
              <svg viewBox="0 0 100 60" className="w-16 h-10" xmlns="http://www.w3.org/2000/svg">
                <polyline points="0,50 20,40 40,45 60,30 80,35 100,20" fill="none" stroke="#3B82F6" strokeWidth="3" />
                <circle cx="100" cy="20" r="4" fill="#3B82F6" />
              </svg>
            </div>
            <Counter end={70} suffix="M+" duration={2500} />
            <p className="text-gray-600 font-medium">Shipment Records</p>
            <div className="absolute bottom-0 right-0 opacity-10">
              <svg className="w-24 h-24" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="20" y="30" width="60" height="40" fill="#3B82F6" rx="4" />
              </svg>
            </div>
          </div>

          {/* Stat Card 2 */}
          <div className="relative bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-600 rounded-lg p-3">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <svg viewBox="0 0 100 60" className="w-16 h-10" xmlns="http://www.w3.org/2000/svg">
                <circle cx="20" cy="30" r="15" fill="none" stroke="#10B981" strokeWidth="2" />
                <circle cx="50" cy="30" r="15" fill="none" stroke="#10B981" strokeWidth="2" />
                <circle cx="80" cy="30" r="15" fill="none" stroke="#10B981" strokeWidth="2" />
              </svg>
            </div>
            <Counter end={190} suffix="+" duration={2500} />
            <p className="text-gray-600 font-medium">Countries Covered</p>
            <div className="absolute bottom-0 right-0 opacity-10">
              <svg className="w-24 h-24" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="40" fill="#10B981" />
              </svg>
            </div>
          </div>

          {/* Stat Card 3 */}
          <div className="relative bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-purple-600 rounded-lg p-3">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <svg viewBox="0 0 100 60" className="w-16 h-10" xmlns="http://www.w3.org/2000/svg">
                <rect x="5" y="35" width="15" height="25" fill="#8B5CF6" rx="2" />
                <rect x="28" y="25" width="15" height="35" fill="#8B5CF6" rx="2" />
                <rect x="51" y="20" width="15" height="40" fill="#8B5CF6" rx="2" />
                <rect x="74" y="10" width="15" height="50" fill="#8B5CF6" rx="2" />
              </svg>
            </div>
            <Counter end={5000} suffix="+" duration={2500} />
            <p className="text-gray-600 font-medium">Active Users</p>
            <div className="absolute bottom-0 right-0 opacity-10">
              <svg className="w-24 h-24" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <polygon points="50,10 90,90 10,90" fill="#8B5CF6" />
              </svg>
            </div>
          </div>

          {/* Stat Card 4 */}
          <div className="relative bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-orange-600 rounded-lg p-3">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <svg viewBox="0 0 100 60" className="w-16 h-10" xmlns="http://www.w3.org/2000/svg">
                <path d="M 10 50 Q 30 10, 50 30 T 90 20" fill="none" stroke="#F97316" strokeWidth="3" />
                <circle cx="90" cy="20" r="4" fill="#F97316" />
              </svg>
            </div>
            <h3 className="text-4xl font-bold text-gray-900 mb-2">24/7</h3>
            <p className="text-gray-600 font-medium">Real-Time Updates</p>
            <div className="absolute bottom-0 right-0 opacity-10">
              <svg className="w-24 h-24" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#F97316" strokeWidth="8" strokeDasharray="20,10" />
              </svg>
            </div>
          </div>
        </div>

        {/* Additional Info Bar */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="flex items-center gap-4">
              <svg className="w-12 h-12 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <div>
                 <p className="text-2xl font-bold">99%</p>
                <p className="text-blue-100 text-sm">Accuracy Rate</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <svg className="w-12 h-12 text-green-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <div>
                <p className="text-2xl font-bold">ISO Certified</p>
                <p className="text-blue-100 text-sm">Quality Standards</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <svg className="w-12 h-12 text-pink-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
              <div>
                 <p className="text-2xl font-bold">98%</p>
                <p className="text-blue-100 text-sm">Customer Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
