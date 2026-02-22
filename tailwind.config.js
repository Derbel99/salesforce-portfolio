/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./**/*.html",
  ],
  theme: {
    extend: {
      colors: {
        // Salesforce-inspired color palette
        primary: {
          50: '#F0F7FF',
          100: '#E1EFFE',
          200: '#C3DDFD',
          300: '#A4CCFC',
          400: '#86BBFB',
          500: '#0B385B', // Salesforce Navy (main primary)
          600: '#0A2E48',
          700: '#082438',
          800: '#061B2A',
          900: '#051320',
        },
        accent: {
          50: '#F0FAFE',
          100: '#E1F5FC',
          200: '#B3E5FC',
          300: '#81D4FA',
          400: '#4FC3F7',
          500: '#00A1DE', // Salesforce Cyan Accent
          600: '#00839D',
          700: '#006064',
          800: '#004D4D',
          900: '#003838',
        },
        success: '#04A959',
        warning: '#FF9500',
        neutral: {
          50: '#F5F7FA',
          100: '#EBF0F5',
          200: '#D7DFE8',
          300: '#BDC5D1',
          400: '#8B92A9',
          500: '#6B7280',
          600: '#4B5563',
          700: '#3D4654',
          800: '#2D3748',
          900: '#1A202C',
        },
      },
      fontFamily: {
        sans: ['Segoe UI', 'Roboto', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'Monaco', 'Courier New', 'monospace'],
      },
      spacing: {
        'section': '5rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in',
        'slide-up': 'slideUp 0.6s ease-out',
        'bounce-soft': 'bounceSoft 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': {
            opacity: '0',
            transform: 'translateY(20px)'
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)'
          },
        },
        bounceSoft: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  darkMode: 'class',
  plugins: [],
}
