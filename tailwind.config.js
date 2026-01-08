/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navbar: {
          light: '#ffffff',
          dark: '#0B0C0F',
        },
        primary: '#000000',
        'primary-foreground': '#ffffff',
        secondary: '#f1f5f9',
        'secondary-foreground': '#000000',
        destructive: '#ef4444',
        'destructive-foreground': '#ffffff',
        background: '#ffffff',
        foreground: '#000000',
        muted: '#f1f5f9',
        'muted-foreground': '#64748b',
        accent: '#f1f5f9',
        'accent-foreground': '#000000',
        popover: '#ffffff',
        'popover-foreground': '#000000',
        input: '#e2e8f0',
        ring: '#000000',
        border: '#e2e8f0',
      },
      keyframes: {
        'navbar-slide-down': {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'navbar-dropdown': {
          '0%': { opacity: '0', transform: 'rotateX(-12deg) scale(0.9)' },
          '100%': { opacity: '1', transform: 'rotateX(0) scale(1)' },
        },
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'blur-in': {
          '0%': { filter: 'blur(8px)', opacity: '0.3' },
          '100%': { filter: 'blur(0)', opacity: '1' },
        },
        'tilt-in': {
          '0%': { transform: 'translateY(20px) rotateX(8deg) skewX(6deg)', opacity: '0' },
          '100%': { transform: 'translateY(0) rotateX(0) skewX(0)', opacity: '1' },
        },
      },
      animation: {
        'navbar-slide-down': 'navbar-slide-down 0.3s ease-out',
        'navbar-dropdown': 'navbar-dropdown 0.2s ease-out',
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in-up': 'fade-in-up 500ms ease-out both',
        'fade-in-up-delayed': 'fade-in-up 700ms ease-out 120ms both',
        'blur-in': 'blur-in 600ms ease-out both',
        'tilt-in': 'tilt-in 700ms ease-out both',
      },
      backdropBlur: {
        md: '12px',
      }
    },
  },
  plugins: [],
}
