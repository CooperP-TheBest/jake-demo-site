import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'mil-black': '#0a0a0a',
        'mil-dark': '#111410',
        'mil-green': '#1a2018',
        'mil-olive': '#2d3a22',
        'mil-olive-mid': '#3d4f2e',
        'mil-tan': '#c2a87a',
        'mil-tan-light': '#d4bc96',
        'mil-offwhite': '#f0ece3',
        'mil-cream': '#e8e0d0',
        'mil-gray': '#7a7a72',
      },
      fontFamily: {
        serif: ['Georgia', 'Times New Roman', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Courier New', 'monospace'],
      },
      backgroundImage: {
        'camo-pattern': "url('/images/camo-texture.svg')",
      },
    },
  },
  plugins: [],
}
export default config
