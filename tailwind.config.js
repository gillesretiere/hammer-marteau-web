/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html","./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        paper:  { DEFAULT: 'var(--paper)', 2: 'var(--paper-2)' },
        ink:    { DEFAULT: 'var(--ink)', soft: 'var(--ink-soft)' },
        rule:   { DEFAULT: 'var(--rule)', strong: 'var(--rule-strong)' },
        accent: {
          DEFAULT: 'var(--accent)',
          text:    'var(--accent-text)',
          soft:    'var(--accent-soft)',
          on:      'var(--on-accent)',
        },
        secondary: {
          DEFAULT: 'var(--secondary)',
          text:    'var(--secondary-text)',
          soft:    'var(--secondary-soft)',
        },
        success: { DEFAULT: 'var(--success)', soft: 'var(--success-soft)' },
        warning: { DEFAULT: 'var(--warning)', soft: 'var(--warning-soft)' },
        danger:  { DEFAULT: 'var(--danger)',  soft: 'var(--danger-soft)' },
        focus: 'var(--focus)',
        // Gammes du design system (charte.md) : texte au pas 700 (clair) ou 300 (sombre),
        // boutons et accents au 600, fonds 50-100, filets 200.
        vermillon: { 50: '#FEF4F2', 100: '#FEE7E2', 200: '#FECEC3', 300: '#FFA795', 400: '#F97961', 500: '#E2563D', 600: '#C53A22', 700: '#A22812', 800: '#7D1C0B', 900: '#5B1105' },
        prusse:    { 50: '#F2F7FE', 100: '#E2EEFF', 200: '#C3DDFF', 300: '#9CC4F7', 400: '#75A7E7', 500: '#568DD2', 600: '#3D73B6', 700: '#2C5C96', 800: '#204674', 900: '#143154' },
        pierre:    { 50: '#FAFAF8', 100: '#F1F1EC', 200: '#D6D6D0', 300: '#BEBEBA', 400: '#999993', 500: '#8A8A83', 600: '#5E5E58', 700: '#484844', 800: '#2E2E2C', 900: '#1C1C1C' },
        vert:      { 50: '#F0FAF2', 100: '#DFF3E2', 200: '#C2E5C8', 300: '#9AD1A4', 400: '#71B880', 500: '#4E9F63', 600: '#33854A', 700: '#226B38', 800: '#18522A', 900: '#0E3A1C' },
        ocre:      { 50: '#FDF6EC', 100: '#FAEAD5', 200: '#F2D6B0', 300: '#E4B97D', 400: '#CF9948', 500: '#B87D10', 600: '#986600', 700: '#7B5100', 800: '#5E3E01', 900: '#432B01' },
        carmin:    { 50: '#FEF4F4', 100: '#FEE6E7', 200: '#FECCCF', 300: '#FEA4AB', 400: '#F57885', 500: '#DE5669', 600: '#C03A51', 700: '#9E283E', 800: '#7A1D2E', 900: '#59121F' },
        brand: {
          bg:      'var(--bg)',
          card:    'var(--bg-card)',
          surface: 'var(--surface)',
          primary: 'var(--primary)',
          hover:   'var(--primary-hover)',
          heading: 'var(--text-h)',
          body:    'var(--text-b)',
          muted:   'var(--text-m)',
          border:  'var(--border)',
          accent:  'var(--accent)',
          accent2: 'var(--accent2)',
        }
      },
      fontFamily: {
        primary:   ['var(--font-titre)'],
        texte:     ['var(--font-texte)'],
        serif:     ['var(--font-serif)'],
      },
      boxShadow: {
        card: 'var(--card-shadow)',
      },
      animation:  { marquee: 'marquee 30s linear infinite' },
      keyframes:  { marquee: { '0%': { transform:'translateX(0%)' }, '100%': { transform:'translateX(-100%)' } } },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
