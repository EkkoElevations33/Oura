/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#9333EA',
        secondary: '#B829F7', // Updated to neon purple
        cosmic: {
          purple: '#9333EA',
          blue: '#3F51B5',
          pink: '#B026FF',
          neon: '#B829F7' // Added neon purple variant
        },
        background: {
          dark: '#090418',
          light: '#1E293B'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        space: ['Exo 2', 'Rajdhani', 'Orbitron', 'sans-serif']
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        pulse: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.5 }
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)', opacity: 0 },
          '100%': { transform: 'translateY(0)', opacity: 1 }
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' }
        },
        scanlight: {
          '0%, 100%': { opacity: 0 },
          '50%': { opacity: 1 }
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' }
        },
        skew: {
          '0%': { transform: 'skewX(0)' },
          '15%': { transform: 'skewX(5deg)' },
          '30%': { transform: 'skewX(-5deg)' },
          '45%': { transform: 'skewX(2.5deg)' },
          '60%': { transform: 'skewX(-2.5deg)' },
          '75%, 100%': { transform: 'skewX(0)' }
        },
        glow: {
          '0%, 100%': { textShadow: '0 0 10px rgba(147, 51, 234, 0.5), 0 0 20px rgba(147, 51, 234, 0.3)' },
          '50%': { textShadow: '0 0 20px rgba(147, 51, 234, 0.8), 0 0 30px rgba(147, 51, 234, 0.5)' }
        }
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        pulse: 'pulse 3s ease-in-out infinite',
        slideUp: 'slideUp 0.5s ease-out forwards',
        shimmer: 'shimmer 2s infinite',
        scanlight: 'scanlight 4s ease-in-out infinite',
        gradient: 'gradient 3s ease infinite',
        skew: 'skew 2s ease-in-out',
        glow: 'glow 3s ease-in-out infinite'
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(var(--tw-gradient-stops))',
      },
      backgroundSize: {
        'size-200': '200% 100%',
      },
      backgroundPosition: {
        'pos-0': '0% 0%',
        'pos-100': '100% 0%',
      },
      dropShadow: {
        'glow': '0 0 10px rgba(255, 255, 255, 0.35)',
        'neon': '0 0 15px rgba(184, 41, 247, 0.5)',
        'neon-lg': '0 0 25px rgba(184, 41, 247, 0.6)',
        'neon-xl': '0 0 40px rgba(184, 41, 247, 0.7)'
      },
      textShadow: {
        'sm': '0 1px 2px rgba(0, 0, 0, 0.8)',
        'md': '0 2px 4px rgba(0, 0, 0, 0.8)',
        'lg': '0 4px 6px rgba(0, 0, 0, 0.8)',
        'glow': '0 0 8px rgba(147, 51, 234, 0.5), 0 0 16px rgba(147, 51, 234, 0.3)',
        'neon': '0 0 8px rgba(184, 41, 247, 0.5), 0 0 16px rgba(184, 41, 247, 0.3)',
        'cosmic': '0 0 12px rgba(147, 51, 234, 0.7), 0 0 24px rgba(147, 51, 234, 0.4)'
      },
      skew: {
        '30': 'skewX(30deg)',
      }
    }
  },
  plugins: [],
};