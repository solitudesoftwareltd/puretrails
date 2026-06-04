/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}"],
  theme: {
    extend: {
      // Add your design tokens here
      // colors: {}
      // fontFamily: {}
      // spacing: {}

      colors: {
        brand: {
          primary: "hsla(42, 95%, 59%, 1)",
          secondary: "hsla(120, 100%, 50%, 1)",
        },
      },

      fontFamily: {
        sans: ["Outfit", "sans-serif"], // replaces the default sans
        outfit: ["Outfit", "sans-serif"],
      },
      maxWidth: {
        content: "1060px",
      },
    },
  },
  plugins: [],
};
