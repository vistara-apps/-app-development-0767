/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 15%, 95%)',
        accent: 'hsl(160, 100%, 40%)',
        primary: 'hsl(210, 100%, 50%)',
        surface: 'hsl(0, 0%, 100%)',
        textPrimary: 'hsl(210, 15%, 15%)',
        textSecondary: 'hsl(210, 15%, 50%)',
        dark: {
          bg: 'hsl(222, 84%, 5%)',
          surface: 'hsl(222, 84%, 10%)',
          primary: 'hsl(217, 91%, 60%)',
          accent: 'hsl(160, 100%, 40%)',
          text: 'hsl(0, 0%, 98%)',
          textSecondary: 'hsl(215, 20%, 65%)'
        }
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px'
      },
      boxShadow: {
        'card': '0 5px 15px hsla(210, 15%, 0%, 0.1)',
        'hover': '0 8px 24px hsla(210, 15%, 0%, 0.12)'
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px'
      }
    },
  },
  plugins: [],
}