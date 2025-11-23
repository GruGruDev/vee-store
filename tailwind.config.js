/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Màu sang trọng vintage theo logo VEE
        vee: {
          50: "#F9F8F6", // Trắng kem
          100: "#EFE9E3", // Beige sáng
          200: "#E5DDD4", // Beige
          300: "#D9CFC7", // Taupe
          400: "#C9B59C", // Nâu vàng bronze (màu logo)
          500: "#B5A08A", // Nâu vàng đậm
          600: "#9A8570", // Nâu
          700: "#7D6B58", // Nâu đậm
          800: "#5D5042", // Nâu chocolate
          900: "#3D3530", // Nâu gần đen
        },
        // Màu bronze/gold cho accents
        bronze: {
          50: "#FAF8F5",
          100: "#F5EFE7",
          200: "#E8DBC8",
          300: "#D4BE9F",
          400: "#C9B59C", // Màu chính của logo
          500: "#B39B7A",
          600: "#957D5F",
          700: "#76614A",
          800: "#5A4839",
          900: "#3D302A",
        },
      },
      fontFamily: {
        heading: ["Prata", "Georgia", "serif"],
        body: ["Inter", "sans-serif"],
      },
      animation: {
        float: "float 3s ease-in-out infinite",
        "pulse-soft": "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      backgroundImage: {
        "vee-gradient":
          "linear-gradient(135deg, #F9F8F6 0%, #EFE9E3 50%, #D9CFC7 100%)",
        "bronze-gradient": "linear-gradient(135deg, #C9B59C 0%, #B39B7A 100%)",
      },
    },
  },
  plugins: [],
};
