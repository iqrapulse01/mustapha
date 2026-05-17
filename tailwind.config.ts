/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
        'blue-ice': '#4A90D9',
          slate: {
            primary: '#1B2A4E',
            dark: '#141E36',
            light: '#2A3F6B',
          },
          copper: {
            DEFAULT: '#C77D3F',
            dark: '#A86532',
            light: '#D99A66',
          },
          soft: {
            gray: '#F4F5F7',
            dark: '#E5E7EB',
          },
          urgent: {
            DEFAULT: '#D9322F',
            dark: '#B52A28',
            light: '#E85C59',
          },
        },
        fontFamily: {
          inter: ['Inter', 'sans-serif'],
          manrope: ['Manrope', 'sans-serif'],
        },
      },
    },
    plugins: [],
  }