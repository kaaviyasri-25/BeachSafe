/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#0b192c',
          800: '#1e3e62',
          700: '#2b547e',
          600: '#38699b',
        },
        ocean: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0066cc',
          700: '#0052a3',
          800: '#075985',
          900: '#0c4a6e',
        },
        aqua: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
        },
        safety: {
          safe: '#16a34a',      // 80-100: Safe (Green)
          moderate: '#0ea5e9',  // 60-79: Moderate (Ocean Blue / Cyan)
          risky: '#d97706',     // 40-59: Risky (Amber / Orange)
          unsafe: '#dc2626',    // 0-39: Unsafe (Red)
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(11, 25, 44, 0.08)',
        'card-hover': '0 12px 24px -6px rgba(0, 102, 204, 0.12), 0 4px 16px -4px rgba(11, 25, 44, 0.04)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      }
    },
  },
  plugins: [],
}
