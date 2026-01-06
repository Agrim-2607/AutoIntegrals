/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
 theme: {
  extend: {
    animation: {
      fadeIn: "fadeIn 0.25s ease-out",
    },
    keyframes: {
      fadeIn: {
        from: { opacity: 0, transform: "scale(0.97)" },
        to: { opacity: 1, transform: "scale(1)" },
      },
    },
  },
},

  plugins: [],
}