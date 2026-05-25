/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fbf7f0',
          100: '#f5ebe0',
          200: '#e6ccb2',
          300: '#ddb892',
          400: '#b08968',
          500: '#7f5539',
          600: '#9c6644',
          700: '#582f0e',
          800: '#432818',
          900: '#301a0f',
        },
        gold: {
          50: '#fdfbf7',
          100: '#faf5e6',
          200: '#f3e6c2',
          300: '#ebd69d',
          400: '#dbb655',
          500: '#cb9b27',
          600: '#b7831d',
          700: '#946618',
          800: '#704c14',
          950: '#1b1204',
        },
        dark: {
          50: '#f6f6f7',
          100: '#eef0f2',
          200: '#d5d9e0',
          300: '#adb7c4',
          400: '#7e8ca3',
          500: '#5a6982',
          600: '#46536b',
          700: '#3a4459',
          800: '#181b24',
          900: '#0f1115',
          950: '#07080a',
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
        'luxury-gradient': 'linear-gradient(135deg, #181b24 0%, #07080a 100%)',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glass-hover': '0 8px 32px 0 rgba(199, 142, 39, 0.15)',
        'gold-glow': '0 0 20px 2px rgba(203, 155, 39, 0.25)',
      },
      backdropBlur: {
        'xs': '2px',
      },
      animation: {
        'pulse-glow': 'pulseGlow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: 0.6, transform: 'scale(1)' },
          '50%': { opacity: 0.9, transform: 'scale(1.02)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
