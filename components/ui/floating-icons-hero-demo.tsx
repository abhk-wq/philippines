'use client';

import * as React from 'react';
import {
  FloatingIconsHero,
  type FloatingIconsHeroProps,
} from '@/components/ui/floating-icons-hero-section';

// Mexico Trade-Related SVG Icons
const IconShip = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L2 8V20H22V8L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="currentColor" opacity="0.8"/>
    <path d="M12 12V20" stroke="white" strokeWidth="1.5"/>
    <circle cx="12" cy="14" r="1.5" fill="white"/>
  </svg>
);

const IconTruck = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 6H9V18H1V6Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="currentColor" opacity="0.8"/>
    <path d="M9 9H23V18H9V9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="4" cy="20" r="2" stroke="currentColor" strokeWidth="2" fill="none"/>
    <circle cx="20" cy="20" r="2" stroke="currentColor" strokeWidth="2" fill="none"/>
  </svg>
);

const IconBox = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 4H21V20H3V4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="currentColor" opacity="0.8"/>
    <path d="M3 9H21" stroke="white" strokeWidth="1" opacity="0.7"/>
    <path d="M12 4V20" stroke="white" strokeWidth="1" opacity="0.7"/>
  </svg>
);

const IconGlobe = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
    <path d="M2 12H22M12 2C15.5 5 17 8 17 12C17 16 15.5 19 12 22C8.5 19 7 16 7 12C7 8 8.5 5 12 2Z" stroke="currentColor" strokeWidth="2" fill="currentColor" opacity="0.8"/>
  </svg>
);

const IconChart = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 20V4M3 20H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M6 16V8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="currentColor" opacity="0.8"/>
    <path d="M12 16V4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="currentColor" opacity="0.8"/>
    <path d="M18 16V9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="currentColor" opacity="0.8"/>
  </svg>
);

const IconFactory = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 14V20H22V14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="currentColor" opacity="0.8"/>
    <path d="M4 14V8L8 3V8L12 2V8L16 4V8L20 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const IconHandshake = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 11V19H21V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="currentColor" opacity="0.8"/>
    <path d="M12 11L3 8L8 5M12 11L21 8L16 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const IconDatabase = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="12" cy="5" rx="10" ry="3" stroke="currentColor" strokeWidth="2" fill="currentColor" opacity="0.8"/>
    <path d="M2 5V19C2 21 12 23 22 19V5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none"/>
    <line x1="2" y1="12" x2="22" y2="12" stroke="currentColor" strokeWidth="1" opacity="0.5"/>
  </svg>
);

const IconTrade = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 8L12 2L20 8V18H4V8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="currentColor" opacity="0.8"/>
    <path d="M9 18V10M15 18V10" stroke="white" strokeWidth="1.5"/>
    <circle cx="9" cy="6" r="1.5" fill="white"/>
    <circle cx="15" cy="6" r="1.5" fill="white"/>
  </svg>
);

const IconMexico = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 6H21V18H3V6Z" stroke="currentColor" strokeWidth="2" fill="currentColor" opacity="0.8"/>
    <path d="M3 6L8 12L3 18" stroke="white" strokeWidth="1.5" opacity="0.7"/>
    <path d="M21 6L16 12L21 18" stroke="white" strokeWidth="1.5" opacity="0.7"/>
  </svg>
);

const IconExport = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 7L12 3L21 7V19H3V7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="currentColor" opacity="0.8"/>
    <path d="M12 11V20M8 16L12 20L16 16" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const IconNetwork = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" fill="currentColor" opacity="0.3"/>
    <circle cx="6" cy="8" r="2" stroke="currentColor" strokeWidth="2" fill="currentColor"/>
    <circle cx="18" cy="8" r="2" stroke="currentColor" strokeWidth="2" fill="currentColor"/>
    <circle cx="12" cy="18" r="2" stroke="currentColor" strokeWidth="2" fill="currentColor"/>
    <line x1="6" y1="8" x2="12" y2="12" stroke="currentColor" strokeWidth="1" opacity="0.5"/>
    <line x1="18" y1="8" x2="12" y2="12" stroke="currentColor" strokeWidth="1" opacity="0.5"/>
    <line x1="12" y1="12" x2="12" y2="18" stroke="currentColor" strokeWidth="1" opacity="0.5"/>
  </svg>
);

const IconAnalytics = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 19H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M5 19V13M9 19V9M13 19V15M17 19V8M21 19V11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="currentColor" opacity="0.8"/>
    <path d="M9 9L13 5L17 8L21 3" stroke="white" strokeWidth="1" opacity="0.6"/>
  </svg>
);

// Define the icons with their unique positions for the Mexico trade theme
const mexicoTradeIcons: FloatingIconsHeroProps['icons'] = [
  { id: 1, icon: IconShip, className: 'top-[10%] left-[10%]' },
  { id: 2, icon: IconTruck, className: 'top-[20%] right-[8%]' },
  { id: 3, icon: IconBox, className: 'top-[80%] left-[10%]' },
  { id: 4, icon: IconGlobe, className: 'bottom-[10%] right-[10%]' },
  { id: 5, icon: IconChart, className: 'top-[5%] left-[30%]' },
  { id: 6, icon: IconFactory, className: 'top-[5%] right-[30%]' },
  { id: 7, icon: IconHandshake, className: 'bottom-[8%] left-[25%]' },
  { id: 8, icon: IconDatabase, className: 'top-[40%] left-[15%]' },
  { id: 9, icon: IconTrade, className: 'top-[75%] right-[25%]' },
  { id: 10, icon: IconMexico, className: 'top-[90%] left-[70%]' },
  { id: 11, icon: IconExport, className: 'top-[50%] right-[5%]' },
  { id: 12, icon: IconNetwork, className: 'top-[55%] left-[5%]' },
  { id: 13, icon: IconAnalytics, className: 'top-[5%] left-[55%]' },
  { id: 14, icon: IconShip, className: 'bottom-[5%] right-[45%]' },
  { id: 15, icon: IconChart, className: 'top-[25%] right-[20%]' },
  { id: 16, icon: IconTruck, className: 'top-[60%] left-[30%]' },
];

export default function FloatingIconsHeroDemo() {
  return (
    <FloatingIconsHero
      title="Mexico Trade Data Hub"
      subtitle="Access comprehensive import and export data from Mexican companies. Connect with thousands of verified traders and unlock business opportunities across borders."
      ctaText="Explore Trade Data"
      ctaHref="#"
      icons={mexicoTradeIcons}
    />
  );
}
