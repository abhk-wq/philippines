'use client'

import Link from 'next/link'
import { Navbar1 } from './ui/shadcnblocks-navbar1'
import { ArrowDownToLine, ArrowUpFromLine } from 'lucide-react'

export default function Header() {
  const menuItems = [
    
    {
      title: 'About Us',
      url: '/about-us',
    },
     {
      title: 'Search Data',
      url: '/search-data',
    },
    {
      title: 'Data',
      url: '#',
      items: [
       
        {
          title: 'Import Data',
          description: 'Find import information',
          icon: <ArrowDownToLine className="size-5 shrink-0" />,
          url: '/import-data',
        },
        {
          title: 'Export Data',
          description: 'Find export information',
          icon: <ArrowUpFromLine className="size-5 shrink-0" />,
          url: '/export-data',
        },
      ],
    },
    {
      title: 'Pricing',
      url: '/pricing',
    },
   
  ]

  return (
    <Navbar1
      logo={{
        url: '/',
        src: '/images/logo.png',
        alt: 'Mexico Importer',
      }}
      
      menu={menuItems}
      mobileExtraLinks={[
        
      ]}
      auth={{
        login: { text: 'Log in', url: 'https://dashboard.exportgenius.in/' },
        signup: { text: 'Schedule Demo', url: '/schedule-demo' },
      }}
    />
  )
}

