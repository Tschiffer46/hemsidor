import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  // brand.css har en egen reset. Tailwinds preflight skulle skriva över den.
  corePlugins: { preflight: false },
  theme: {
    extend: {},
  },
  plugins: [],
}

export default config
