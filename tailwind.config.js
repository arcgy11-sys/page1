/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-navy': '#0A0F1E',
        'primary': '#8B5CF6',
        'on-primary': '#FFFFFF',
        'on-dark': '#FFFFFF',
        'canvas': '#FFFFFF',
        'surface': '#F9FAFB',
        'ink': '#111827',
        'steel': '#6B7280',
        'hairline': '#E5E7EB',
        'hairline-strong': '#D1D5DB',
        'card-tint-lavender': '#EDE9FE',
        'card-tint-peach': '#FFEDD5',
        'card-tint-mint': '#D1FAE5',
        'brand-purple-800': '#5B21B6',
        'brand-orange-deep': '#C2410C',
        'brand-green': '#059669',
      },
      borderRadius: {
        'md': '8px',
        'lg': '12px',
        'full': '9999px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        'xxl': '48px',
        'hero': '80px',
      }
    },
  },
  plugins: [],
}
