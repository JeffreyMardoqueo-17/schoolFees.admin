/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}", 
    "./pages/**/*.{js,ts,jsx,tsx}", 
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
   theme: {
    extend: {
      colors: {
        brand: {
          900: "#06011cff",  // Azul marino muy oscuro
          800: "#0B0524",  // Azul marino principal (brand)
          700: "#133E7C",  // Azul marino más claro
          600: "#1E5AA8",  // Azul vibrante (hover/acento)
          100: "#E6EEF5",  // Fondo suave
        },
        neutral: {
          900: "#1A1A1A",  // Texto fuerte
          100: "#F5F7FA",  // Fondo neutro
        }
      }
    },
  },
  plugins: [],
}
