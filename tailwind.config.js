/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        african: {
          orange: '#EA580C',
          gold: '#F59E0B',
          terracotta: '#DC2626',
          sand: '#FEF3C7',
          earth: '#78350F',
        }
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'african-gradient': 'linear-gradient(135deg, #FB923C 0%, #EA580C 50%, #DC2626 100%)',
        'african-pattern': "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23fb923c' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
      },
      boxShadow: {
        'african': '0 10px 40px -10px rgba(234, 88, 12, 0.5)',
        'african-lg': '0 20px 60px -10px rgba(234, 88, 12, 0.6)',
      }
    },
  },
  plugins: [],
}