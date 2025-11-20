export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        inter: ["Inter", "system-ui", "sans-serif"]
      },
      colors: {
        primary: {
          DEFAULT: "#0ea5e9",
          600: "#0284c7"
        },
        surface: "#0b1220"
      }
    }
  },
  plugins: []
};