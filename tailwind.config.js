/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Sora', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        cyan: { neon: '#00f2ff', dim: 'rgba(0,242,255,0.15)', glow: 'rgba(0,242,255,0.35)' },
        violet: { orb: '#7c3aed', bright: '#a855f7' },
      },
      boxShadow: {
        'glass':       '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)',
        'glass-hover': '0 12px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.12)',
        'recessed':    'inset 0 2px 6px rgba(0,0,0,0.45), inset 0 1px 2px rgba(0,0,0,0.3)',
        'recessed-focus': 'inset 0 2px 8px rgba(0,0,0,0.6), 0 0 0 2px rgba(0,242,255,0.45), 0 0 20px rgba(0,242,255,0.15)',
        'rank-glow':   '0 0 60px rgba(0,242,255,0.25), 0 0 120px rgba(0,242,255,0.1)',
        'btn-primary': '0 0 24px rgba(0,242,255,0.35), 0 4px 20px rgba(0,0,0,0.4)',
        'neo':         '6px 6px 16px rgba(0,0,0,0.5), -2px -2px 8px rgba(255,255,255,0.03)',
        'neo-press':   'inset 4px 4px 10px rgba(0,0,0,0.6), inset -2px -2px 6px rgba(255,255,255,0.02)',
      },
      backdropBlur: {
        xs: '4px',
        xl: '20px',
        '2xl': '30px',
      },
      animation: {
        'drift-1': 'drift1 22s ease-in-out infinite alternate',
        'drift-2': 'drift2 18s ease-in-out infinite alternate',
        'drift-3': 'drift3 26s ease-in-out infinite alternate',
        'bar-wave': 'barUp 0.9s ease-in-out infinite',
        'blink': 'blink 1.2s ease-in-out infinite',
        'rank-reveal': 'rankReveal 0.6s cubic-bezier(0.34,1.56,0.64,1) both',
        'scroll-binary': 'scrollBinary 28s linear infinite',
        'pulse-ring': 'pulseRing 3s ease-in-out infinite',
      },
      keyframes: {
        drift1: {
          from: { transform: 'translate(0,0) scale(1)' },
          to:   { transform: 'translate(100px,70px) scale(1.15)' },
        },
        drift2: {
          from: { transform: 'translate(0,0) scale(1)' },
          to:   { transform: 'translate(-90px,-60px) scale(1.1)' },
        },
        drift3: {
          from: { transform: 'translate(0,0)' },
          to:   { transform: 'translate(-60px,80px)' },
        },
        barUp: {
          '0%,100%': { transform: 'scaleY(0.35)', opacity: '0.35' },
          '50%':     { transform: 'scaleY(1)',    opacity: '1' },
        },
        blink: {
          '0%,100%': { opacity: '1' },
          '50%':     { opacity: '0.25' },
        },
        rankReveal: {
          from: { transform: 'scale(0.6) translateY(20px)', opacity: '0' },
          to:   { transform: 'scale(1) translateY(0)',       opacity: '1' },
        },
        scrollBinary: {
          from: { transform: 'translateX(100%)' },
          to:   { transform: 'translateX(-100%)' },
        },
        pulseRing: {
          '0%,100%': { transform: 'translate(-50%,-50%) scale(1)',    opacity: '0.5' },
          '50%':     { transform: 'translate(-50%,-50%) scale(1.08)', opacity: '0.15' },
        },
      },
    },
  },
  plugins: [],
}
