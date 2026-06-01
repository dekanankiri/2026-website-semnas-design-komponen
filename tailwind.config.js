const flowbite = require("flowbite-react/tailwind");
/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./node_modules/flowbite/**/*.js",

    // Or if using `src` directory:
    // "./src/**/*.{js,ts,jsx,tsx}",
    flowbite.content(),
  ],
  theme: {
    screens: {
      xs: "480px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      backgroundImage: {
        polstat: "url('/img/polstat.jpg')",
        mandalaHijau: "url('/img/mandalaHijau.png')", //2023
        mandalaPutih: "url('/img/mandalaPutih.png')", // 2023
        mandalaPutihBgHijau: "url('/img/mandalaPutihBgHijau.png')", // 2023
        ornamenSatuBiru: "url('/img/24/ornamen_1_biru.png')", //2024
        ornamenSatuPutih: "url('/img/24/ornamen_1_putih.png')", //2024
        ornamenSatuPutihDouble: "url('/img/24/ornamen_1_putih_double.png')", //2024
        ornamenSatuOrange: "url('/img/24/ornamen_1_orange.png')", //2024
      },
      colors: {
        primaryDark: "#05516A",
        primaryLight: "#6591A2",
        secondaryDark: "#E17E23",
        secondaryLight: "#FE973D",
        accent: "#e17e23",
        dark: "#1D3B47",
        // tambahan warna SEMNAS 2024
        biru: {
          DEFAULT: "#05516A",
          400: "#05516A", // bg-biru-400 (warna primary)
        },
        oren: {
          300: "#FE973D", // oren muda
          400: "#E17E23", // oren tua
        },
        // ===== SEMNAS 2026 Grand Design =====
        utama26: "#f79039",   // Accent Orange
        gelap26: {
          DEFAULT: "#556b2f",  // Olive Green
          light: "#6b8a3e",   // Olive Green lighter
          dark: "#3d4f22",    // Olive Green darker
        },
        krem26: {
          DEFAULT: "#fff3d5",  // Cream Background
          dark: "#f0e0b8",    // Cream darker
        },
      },
      inset: {
        17: "68px",
        26: "104px",
      },
      fontFamily: {
        sans: ["var(--font-montserrat)"],
        montserrat: ["MONTSERRAT", "sans-serif"],
        cerebri: ["Cerebri Sans", "sans-serif"],
      },
      gridTemplateColumns: {
        "vertical-tree": "1fr 4px 1fr",
      },
    },
  },
  plugins: [require("flowbite/plugin"), flowbite.plugin()],
};
