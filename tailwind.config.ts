import type { Config } from 'tailwindcss'
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx,mdx}"],
  theme: { extend: { colors: { primary: {600:'#2563eb',700:'#1d4ed8'}, accent:{500:'#10b981'} } } },
  plugins: []
}
export default config
