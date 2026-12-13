/** SANGATI design tokens: Premium White + Blue (approved palette only). */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#2563EB', sky: '#60A5FA', ice: '#EFF6FF' },
        ink: '#1E293B',
        muted: '#64748B',
        line: '#E2E8F0',
        success: '#16A34A',
        danger: '#DC2626',
      },
      fontFamily: { sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'] },
      borderRadius: { card: '1rem', control: '0.75rem' },
      boxShadow: {
        soft: '0 1px 2px rgba(30,41,59,0.04), 0 4px 16px rgba(30,41,59,0.06)',
        lift: '0 2px 4px rgba(30,41,59,0.05), 0 12px 32px rgba(37,99,235,0.12)',
      },
      backgroundImage: { 'brand-gradient': 'linear-gradient(135deg, #2563EB 0%, #60A5FA 100%)' },
      screens: { xs: '420px' },
    },
  },
  plugins: [],
}
